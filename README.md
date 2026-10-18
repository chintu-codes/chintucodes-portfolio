AKA ChintuCodes

## Contact form email setup

The contact form sends submissions through the FastAPI backend using SMTP.

1. Copy `backend/.env.example` to `backend/.env` and fill in the MongoDB and SMTP values.
2. For Gmail, enable 2-Step Verification, create an App Password, and use that App Password as `SMTP_PASSWORD`. Do not use your normal Gmail password.
3. Copy `frontend/.env.example` to `frontend/.env` if the backend is running somewhere other than `http://localhost:8000`, then set `REACT_APP_API_URL` to that API URL.
4. Start the backend and frontend separately. The form posts to `/api/contact`; successful submissions arrive at `CONTACT_RECEIVER`.

Never commit either `.env` file or real SMTP credentials.
