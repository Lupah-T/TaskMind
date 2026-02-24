# MERN To-Do Reminder Web App

A clean and simple To-Do reminder web application built with the MERN stack (MongoDB, Express, React, Node.js). 
This app includes automatic email reminders handled by `node-cron` and `nodemailer`, and automatically expires tasks after their scheduled time passes.

## Features
- **Task Management**: Create, edit, and delete tasks with specific dates and times.
- **Automatic Email Reminders**: Receive emails 1 hour and 30 minutes before a task is due.
- **Auto-Expiration**: Tasks automatically move to the History tab once their scheduled time passes.
- **Two Views**: Active Tasks dashboard and History view.
- **Responsive UI**: Clean, minimal design built with Tailwind CSS.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, React Router, Axios, date-fns, lucide-react.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), node-cron, Nodemailer.

---

## 🚀 How to Run Locally

### Prerequisites
1. Node.js installed on your machine.
2. A free MongoDB Atlas cluster and its connection string.
3. A Gmail account with an "App Password" generated for Nodemailer.

### 1. Backend Setup
1. Open a terminal and navigate to the `server` folder:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `server` root and add your details:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_gmail_app_password
   ```
4. Start the server (runs on `http://localhost:5000`):
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Open a new terminal and navigate to the `client` folder:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `client` root (optional if backend is on port 5000):
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start the Vite development server:
   ```bash
   npm run dev
   ```
5. Open your browser to `http://localhost:5173` (or the port Vite provides).

---

## 🌐 Deployment Instructions (Free Tier)

### 1. MongoDB Atlas
- Create a free shared cluster on MongoDB Atlas.
- In Database Access, create a database user with read/write privileges.
- In Network Access, whitelist your IP address (or `0.0.0.0/0` for universal access).
- Get the Connection String (replace `<password>` with the DB user password).

### 2. Backend Deployment (Render or Railway)
**Using Render (Free Web Service):**
1. Connect your GitHub repository to Render.
2. Create a new "Web Service".
3. Set the Root Directory to `server`.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Add Environment Variables: `MONGO_URI`, `EMAIL_USER`, `EMAIL_PASS`.

### 3. Frontend Deployment (Vercel)
**Deploying React (Vite) to Vercel (Recommended):**
1. Push your code to a GitHub repository.
2. Log in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your GitHub repository.
4. **Important**: When configuring the project, set the **Root Directory** to `client` (since the frontend code is inside the `client` folder).
5. Vercel will automatically detect that it's a Vite project. Keep the default Build Command (`npm run build`) and Output Directory (`dist`).
6. Click on **Environment Variables** and add:
   - `VITE_API_URL` set to your newly deployed backend URL from Render (e.g., `https://your-backend.onrender.com/api`).
7. Click **Deploy**. Vercel will build the frontend and provide you with a live URL.
*(Note: A `vercel.json` file is already included in the `client/` folder to ensure React Router client-side routing works properly on Vercel).*
