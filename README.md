# AI Clinic Management + Smart Diagnosis SaaS

A complete MERN stack SaaS application for clinics to manage patients, schedule appointments, write prescriptions (with PDF generation), and provide AI-assisted diagnoses using Gemini API. Roles are strictly separated for Admins, Doctors, Receptionists, and Patients.

## Features
- **Role-Based Access Control**: Admin, Doctor, Receptionist, Patient with dedicated dashboard views.
- **SaaS Subscriptions**: Simulated 'Free' and 'Pro' plans enforcing patient limits and AI access.
- **AI Symptom Checker**: Doctor facing AI tool for quick condition analysis and suggested tests using Gemini 2.5.
- **Prescription PDF Generator**: Built-in jsPDF capabilities to generate and download branded prescriptions.
- **Analytics Dashboard**: Aggregated overview of appointments, common diagnosis, and revenue (Admin/Doctor views).

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS v4, React Router, Axios, Recharts, jsPDF, Lucide React.
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT Auth, `@google/genai`.

## Setup & Local Development

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas URI)
- Google Gemini API Key

### Backend Setup
1. `cd backend`
2. `npm install`
3. Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   GEMINI_API_KEY=your_gemini_api_key
   ```
4. `npm run dev` (Runs backend on http://localhost:5000)

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm run dev` (Runs frontend on standard Vite port, usually http://localhost:5173)

## Deployment

### Backend (Render / Railway)
1. Push the `backend` folder to a repository.
2. Link the repository to Render/Railway.
3. Add the `.env` variables in your hosting dashboard.
4. Set build command to `npm install` and start command to `npm start`.

### Frontend (Vercel)
1. Push the `frontend` folder to a repository.
2. Link the repository to Vercel.
3. Configure the `baseURL` in `frontend/src/services/api.js` to point to your live Backend URL before deploying.
4. Deploy using standard Vite settings.
