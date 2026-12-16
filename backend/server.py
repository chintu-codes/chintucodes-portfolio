from fastapi import FastAPI, APIRouter
from fastapi import HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from email.message import EmailMessage
import os
import logging
import smtplib
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection (optional — the contact form only needs SMTP)
mongo_url = os.environ.get('MONGO_URL', '').strip()
client = AsyncIOMotorClient(mongo_url) if mongo_url else None
db = client[os.environ['DB_NAME']] if client and os.environ.get('DB_NAME') else None

# Create the main app without a prefix
app = FastAPI()


@app.get("/health")
async def health_check():
    database = "not configured"
    if client is not None:
        try:
            await client.admin.command("ping")
            database = "ok"
        except Exception:
            logging.getLogger(__name__).warning("Database ping failed", exc_info=True)
            database = "unavailable"

    return {"status": "ok", "database": database}

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

class ContactMessage(BaseModel):
    name: str = Field(min_length=1, max_length=200)
    email: EmailStr
    message: str = Field(min_length=1, max_length=5000)

    model_config = ConfigDict(str_strip_whitespace=True)

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

@api_router.post("/contact")
async def send_contact_message(input: ContactMessage):
    required_settings = (
        "SMTP_HOST",
        "SMTP_PORT",
        "SMTP_USERNAME",
        "SMTP_PASSWORD",
        "CONTACT_RECEIVER",
    )
    missing_settings = [name for name in required_settings if not os.getenv(name)]
    if missing_settings:
        logger.error("Contact email is not configured; missing %s", ", ".join(missing_settings))
        raise HTTPException(status_code=503, detail="Contact email is not configured")

    email = EmailMessage()
    email["Subject"] = f"Portfolio contact from {input.name}"
    email["From"] = os.environ["SMTP_USERNAME"]
    email["To"] = os.environ["CONTACT_RECEIVER"]
    email["Reply-To"] = input.email
    email.set_content(
        f"Name: {input.name}\n"
        f"Email: {input.email}\n\n"
        f"Project:\n{input.message}"
    )

    try:
        smtp_port = int(os.environ["SMTP_PORT"])
        if smtp_port == 465:
            with smtplib.SMTP_SSL(os.environ["SMTP_HOST"], smtp_port, timeout=15) as smtp:
                smtp.login(os.environ["SMTP_USERNAME"], os.environ["SMTP_PASSWORD"])
                smtp.send_message(email)
        else:
            with smtplib.SMTP(os.environ["SMTP_HOST"], smtp_port, timeout=15) as smtp:
                smtp.starttls()
                smtp.login(os.environ["SMTP_USERNAME"], os.environ["SMTP_PASSWORD"])
                smtp.send_message(email)
    except (OSError, smtplib.SMTPException, ValueError):
        logger.exception("Failed to send contact email")
        raise HTTPException(status_code=502, detail="Unable to send contact message") from None

    return {"message": "Contact message sent"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=[
        origin.strip()
        for origin in os.environ.get(
            'CORS_ORIGINS', 'http://localhost:3000'
        ).split(',')
        if origin.strip()
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    if client is not None:
        client.close()