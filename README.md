AKA ChintuCodes

## Contact form email setup

The contact form sends submissions through the FastAPI backend using the Resend HTTPS API.

1. Create a free account at https://resend.com and an API key at https://resend.com/api-keys.
2. Copy `backend/.env.example` to `backend/.env` and set `RESEND_API_KEY` and `CONTACT_RECEIVER`.
   With the default sender (`onboarding@resend.dev`), `CONTACT_RECEIVER` must be the email address of your Resend account.
3. Copy `frontend/.env.example` to `frontend/.env` if the backend is running somewhere other than `http://localhost:8000`, then set `REACT_APP_API_URL` to that API URL.
4. Start the backend and frontend separately. The form posts to `/api/contact`; successful submissions arrive at `CONTACT_RECEIVER`.

### Deploy the backend on Render (free plan)

1. Push this repo to GitHub.
2. In the Render dashboard, choose **New > Blueprint** and select this repo. Render reads `render.yaml`.
3. Set `RESEND_API_KEY` and `CONTACT_RECEIVER` when Render asks for them (or later under **Environment**).
4. After the deploy, open `https://<your-service>.onrender.com/health`. It should show `{"status":"ok",...}`.
5. Add your site origins to `CORS_ORIGINS` on Render (for example your `.tech` domain).
6. In the frontend build settings, set `REACT_APP_API_URL` to `https://<your-service>.onrender.com` and rebuild.

Later, after you verify your own domain in Resend, set `RESEND_FROM` to `ChintuCodes <contact@yourdomain>`.

Never commit either `.env` file or real API keys.
