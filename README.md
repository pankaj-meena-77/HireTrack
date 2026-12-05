# HireTrack — Full-Stack Job & Internship Board

HireTrack is a full-stack MERN (MongoDB, Express.js, React, Node.js) recruitment and opportunity-tracking web application designed to connect students and early-career engineers directly with recruiters—with zero application fees and real-time application status tracking.

---

## Live Deployment & Demo Credentials

- **Live Web App (Vercel):** https://hire-track-mocha.vercel.app
- **REST API Base URL (Render):** https://hiretrack-m90e.onrender.com/api/opportunities

> **Note:** The backend API is hosted on Render's free tier and spins down after periods of inactivity. Please allow ~30–50 seconds for the initial cold-start request to wake the server.

### Demo Accounts (One-Click Testing)

| Role | Email | Password | Capabilities |
| :--- | :--- | :--- | :--- |
| **Recruiter** | `recruiter@hiretrack.dev` | `<YOUR_SEEDED_RECRUITER_PASSWORD>` | Post new opportunities, manage listings, review applicants |
| **Student** | `<YOUR_SEEDED_STUDENT_EMAIL>` | `<YOUR_SEEDED_STUDENT_PASSWORD>` | Browse/filter roles, apply with one click, track application status |

---

## Key Features

### For Students & Job Seekers
- **Explore Opportunities:** Search and filter internships, full-time roles, and freelance openings by keyword, role type, and work mode (`Remote`, `Hybrid`, `On-Site`).
- **One-Click Direct Applications:** Submit applications directly with a resume/portfolio link and cover note.
- **Application Tracker Dashboard:** Track real-time application statuses (`Applied`, `Shortlisted`, `Interview`, `Selected`, `Rejected`) along with summary metrics.

### For Recruiters & Employers
- **Post Opportunities:** Publish detailed job and internship listings with required skills, compensation, work mode, and deadlines.
- **Applicant Pipeline Management:** Review candidate profiles, resumes, and cover notes per listing, and update hiring statuses in real time.

### Authentication & Security
- **JWT-Based Authentication:** Stateless authentication with role-based access control (`student` vs. `recruiter`) and persistent sessions.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, React Router, Vite, Tailwind CSS |
| **Backend** | Node.js, Express.js, JWT (`jsonwebtoken`), `bcryptjs` |
| **Database** | MongoDB Atlas, Mongoose |
| **Deployment** | Vercel (Frontend), Render (Backend API) |

---

## Project Structure

```text
hiretrack/
├── backend/                 # Express REST API, Mongoose models, JWT middleware & seed script
├── frontend/                # React + Vite + Tailwind CSS client application
│   ├── src/
│   │   ├── api/             # Fetch wrapper with automatic Bearer token injection
│   │   ├── components/      # Reusable layout & homepage UI components
│   │   ├── context/         # AuthContext for session & role state management
│   │   └── pages/           # Login, Register, Opportunities, OpportunityDetails, Dashboard
│   └── vercel.json          # SPA rewrite rules for client-side routing
└── README.md
