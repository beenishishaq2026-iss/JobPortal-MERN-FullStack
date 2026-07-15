# JobPortal – Full-Stack MERN Job Portal

A full-featured job portal inspired by LinkedIn Jobs / Indeed / Rozee.pk, built with the MERN stack and a **BiVerify-style green design system**.

---

## ✨ Features

### Job Seeker
- Browse & search jobs (no login required)
- Register / Login with encrypted passwords (bcrypt) and JWT auth
- Apply for jobs with one click
- Track application status (Pending → Interview → Approved / Rejected)
- Update profile: name, phone, skills, education
- Upload resume (PDF) and avatar photo

### Admin (HR)
- Secure admin dashboard with stats overview
- Post, edit, and delete job listings
- View all applicants per job
- Update applicant status: Approve / Interview / Reject
- View all registered users

---

## 🛠 Tech Stack

| Layer     | Technology                                      |
|-----------|-------------------------------------------------|
| Frontend  | React 18, React Router v6, Axios, Lucide Icons  |
| Backend   | Node.js, Express.js                             |
| Database  | MongoDB, Mongoose                               |
| Auth      | JWT (jsonwebtoken) + bcryptjs                   |
| Uploads   | Multer (resume PDF + avatar image)              |
| Dev Tools | Vite, Nodemon                                   |

---

## 📁 Folder Structure

```
job-portal/
│
├── client/                     # React frontend (Vite)
│   └── src/
│       ├── api/
│       │   └── client.js       # Axios instance + all API methods
│       ├── components/
│       │   ├── Navbar.jsx      # Public top navigation
│       │   ├── UserSidebar.jsx # Job seeker sidebar
│       │   ├── AdminSidebar.jsx
│       │   └── JobCard.jsx     # Reusable job card
│       ├── context/
│       │   └── AuthContext.jsx # Global auth state
│       └── pages/
│           ├── Home/           # Landing page
│           ├── Auth/           # Login + Register
│           ├── Jobs/           # Listing + detail
│           ├── Dashboard/      # User dashboard, applications, profile
│           └── Admin/          # Admin dashboard, jobs CRUD, applicants, users
│
└── server/                     # Express backend
    ├── controllers/
    │   ├── authController.js
    │   ├── jobController.js
    │   ├── applicationController.js
    │   └── userController.js
    ├── models/
    │   ├── User.js
    │   ├── Job.js
    │   └── Application.js
    ├── routes/
    │   ├── auth.js
    │   ├── jobs.js
    │   ├── applications.js
    │   └── users.js
    ├── middleware/
    │   ├── auth.js   # JWT verification
    │   └── admin.js  # Admin role check
    ├── config/
    │   └── multer.js # File upload config
    ├── uploads/      # Auto-created – stores resumes & avatars
    ├── seed.js       # Seed admin + sample jobs
    └── app.js        # Express entry point
```

---

## 🚀 Quick Start

### 1 – Prerequisites

- **Node.js** v18+
- **MongoDB** (local) or a MongoDB Atlas connection string

---

### 2 – Clone & install dependencies

```bash
# Root of the project
git clone <your-repo-url> job-portal
cd job-portal

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

---

### 3 – Configure environment

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/job-portal
JWT_SECRET=change_this_to_a_long_random_string
```

---

### 4 – Seed the database

```bash
cd server
node seed.js
```

Output:
```
✅  Connected to MongoDB
🗑️   Cleared existing data
👤  Admin created  →  admin@jobportal.com  /  admin123
👤  Sample user    →  ali@example.com      /  user123
💼  Created 8 sample jobs
✨  Seeding complete!
```

---

### 5 – Start the servers

**Terminal 1 – Backend:**
```bash
cd server
npm run dev     # nodemon watches for changes
```

**Terminal 2 – Frontend:**
```bash
cd client
npm run dev     # Vite dev server on http://localhost:5173
```

Open **http://localhost:5173** in your browser.

---

## 🔑 Default Credentials

| Role  | Email                  | Password   |
|-------|------------------------|------------|
| Admin | admin@jobportal.com    | admin123   |
| User  | ali@example.com        | user123    |

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint             | Auth  | Description          |
|--------|----------------------|-------|----------------------|
| POST   | /api/auth/register   | –     | Register new user    |
| POST   | /api/auth/login      | –     | Login, returns JWT   |
| GET    | /api/auth/me         | User  | Get current user     |

### Jobs
| Method | Endpoint             | Auth  | Description          |
|--------|----------------------|-------|----------------------|
| GET    | /api/jobs            | –     | List / search jobs   |
| GET    | /api/jobs/:id        | –     | Get single job       |
| POST   | /api/jobs            | Admin | Create job           |
| PUT    | /api/jobs/:id        | Admin | Update job           |
| DELETE | /api/jobs/:id        | Admin | Delete job           |

### Applications
| Method | Endpoint                        | Auth  | Description               |
|--------|---------------------------------|-------|---------------------------|
| POST   | /api/applications               | User  | Apply for a job           |
| GET    | /api/applications/my            | User  | My applications           |
| GET    | /api/applications/stats         | Admin | Dashboard stats           |
| GET    | /api/applications/job/:jobId    | Admin | Applicants for a job      |
| PATCH  | /api/applications/:id/status    | Admin | Update applicant status   |

### Users
| Method | Endpoint             | Auth  | Description              |
|--------|----------------------|-------|--------------------------|
| GET    | /api/users/profile   | User  | Get my profile           |
| PUT    | /api/users/profile   | User  | Update profile + uploads |
| GET    | /api/users           | Admin | Get all users            |

---

## 🗄 MongoDB Collections

### users
```json
{
  "_id": "ObjectId",
  "name": "Ali Khan",
  "email": "ali@example.com",
  "password": "$2b$12$... (bcrypt)",
  "role": "user | admin",
  "phone": "+92 300 1234567",
  "skills": ["React", "Node.js"],
  "education": "B.Sc CS, FAST NUCES",
  "resume": "uploads/resume.pdf",
  "avatar": "uploads/avatar.jpg",
  "createdAt": "ISODate"
}
```

### jobs
```json
{
  "_id": "ObjectId",
  "title": "React Developer",
  "company": "TechCorp",
  "location": "Lahore",
  "salary": 150000,
  "type": "Full-time",
  "description": "...",
  "requirements": "...",
  "createdBy": "ObjectId (admin user)",
  "createdAt": "ISODate"
}
```

### applications
```json
{
  "_id": "ObjectId",
  "userId": "ObjectId",
  "jobId": "ObjectId",
  "status": "Pending | Interview Scheduled | Approved | Rejected",
  "appliedDate": "ISODate"
}
```

---

## 🎨 Design System

Inspired by the **BiVerify** project:

| Token         | Value      | Usage                       |
|---------------|------------|-----------------------------|
| `--primary`   | `#2b9d4e`  | Buttons, sidebar, accents   |
| `--dark`      | `#1f7a3b`  | Hover states, dark tones    |
| `--soft`      | `#8fd6a3`  | Hero text highlights        |
| `--page-bg`   | `#F5F6FA`  | Page background             |
| Font          | DM Sans    | All body text               |
| Mono font     | DM Mono    | Stats / numbers             |

---

## 📦 Build for Production

```bash
# Build the React app
cd client
npm run build

# The /dist folder can be served by any static host or Express
```

Serve client build via Express (add to server/app.js):
```js
const path = require('path');
app.use(express.static(path.join(__dirname, '../client/dist')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});
```

---

## 🤝 Contributing

1. Fork the repo
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit changes: `git commit -m 'feat: add my feature'`
4. Push: `git push origin feature/my-feature`
5. Open a Pull Request
