# HireTrack — Full-Stack Job & Internship Board

HireTrack is a full-stack MERN (MongoDB, Express.js, React, Node.js) recruitment and opportunity-tracking web application designed to connect students and early-career engineers directly with recruiters—with zero application fees and real-time application status tracking.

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

---

## Project Structure

```text
hiretrack/
├── backend/                 # Express REST API, Mongoose models, JWT middleware & seed script
├── frontend/                # React + Vite + Tailwind CSS client application
│   └── src/
│       ├── api/             # Fetch wrapper with automatic Bearer token injection
│       ├── components/      # Reusable layout & homepage UI components
│       ├── context/         # AuthContext for session & role state management
│       └── pages/           # Login, Register, Opportunities, OpportunityDetails, Dashboard
└── README.md