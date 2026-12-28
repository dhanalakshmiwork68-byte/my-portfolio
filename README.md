# Dhanalakshmi G Portfolio

This portfolio uses React and Vite for the frontend, an Express server for the local API, and Vercel Node.js functions for the deployed API. The contact form stores submissions in PostgreSQL and sends an email notification through SMTP.

## Run locally

1. Install Node.js 22 or later.
2. Install dependencies:

   ```powershell
   npm install
   ```

3. Copy `.env.example` to `.env` and fill in your database and SMTP settings:

   ```powershell
   Copy-Item .env.example .env
   ```

4. Create a PostgreSQL database (for example, on Neon or Supabase) and run `db/schema.sql` in its SQL editor.
5. In one terminal, start the API server:

   ```powershell
   npm run server
   ```

6. In another terminal, start the Vite development server:

   ```powershell
   npm run dev
   ```

   Open the Vite URL shown in the terminal (usually `http://localhost:5173`). Requests to `/api` are proxied to the Express server on port 3000.

To build and serve the production app locally, run `npm start` and open `http://localhost:3000`. The health endpoint is `http://localhost:3000/api/health`.

The email settings in `.env.example` use Gmail as an example. Use an app password, not your regular account password. Keep `.env` private; it is ignored by Git.

## Deploy to Vercel

Import the project into Vercel. The Vercel build produces the React frontend in `dist`, while `api/contact.js` and `api/health.js` are served as `/api/contact` and `/api/health`.

In the Vercel project settings, add the same environment variables from `.env.example` for the environments you deploy. Run `db/schema.sql` once against the production PostgreSQL database before accepting contact submissions. The contact endpoint returns a clear error until all required settings and the database schema are available.

## API

- `GET /api/health` returns `{ "status": "ok" }`.
- `POST /api/contact` accepts JSON with `name`, `email`, and `message`. It validates the fields, saves the message, then sends an email notification. If notification delivery fails, the saved record is marked as failed and the API returns an error.

Run the validation tests with `npm test`.
