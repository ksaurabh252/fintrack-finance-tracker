# 💰 FinTrack - Finance Dashboard

A complete **Full Stack Finance Management System** with **role-based access control (RBAC)**, built for both individual and team usage to track income, expenses, generate insights, and manage users with different permission levels.

**Backend**: Node.js | Express | MongoDB  
**Frontend**: React | Vite | Tailwind CSS

---

## ✨ Features

### Authentication & Security

- JWT-based authentication
- Role-based access control (Viewer, Analyst, Admin)
- Secure password hashing
- Protected routes & middleware

### Dashboard Analytics

- Total Income, Expenses & Net Balance
- Category-wise breakdown
- Monthly trends analysis
- Recent activity feed

### Financial Records

- Full CRUD operations
- Advanced filtering (type, category, date range)
- Soft delete for audit trail

### User Management (Admin Only)

- Create, update and delete users
- Change user roles and status
- Activate/Deactivate accounts

### Role-Based Access

| Role    | Dashboard | Records | User Management |
| ------- | --------- | ------- | --------------- |
| Viewer  | ❌        | View    | ❌              |
| Analyst | ✅        | View    | ❌              |
| Admin   | ✅        | Full    | ✅              |

---

## 🛠️ Tech Stack

### Backend

- **Node.js** + **Express.js**
- **MongoDB** + **Mongoose**
- **JWT** for authentication
- **bcrypt** for password security

### Frontend

- **React 18** + **Vite**
- **React Router v6**
- **Tailwind CSS**
- **Axios** for API calls
- **Context API** for state management

---

## 📁 Project Structure

```

fintrack/
├── backend/ # Node.js + Express API
│ ├── src/
│ │ ├── controllers/
│ │ ├── middleware/
│ │ ├── models/
│ │ ├── routes/
│ │ ├── services/
│ │ └── utils/
│ └── server.js
│
├── frontend/ # React + Vite
│ ├── src/
│ │ ├── components/
│ │ ├── context/
│ │ ├── pages/
│ │ ├── services/
│ │ └── App.jsx
│ └── index.html
│
├── .env
└── README.md

```

---

## 🚀 Quick Start

### Prerequisites

- Node.js (v16+)
- MongoDB (local or MongoDB Atlas)

### 1. Clone Repository

```bash
git clone <your-repo-url>
cd fintrack
```

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Update MONGODB_URI and JWT_SECRET in .env
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Update VITE_API_BASE_URL in .env
npm run dev
```

---

## 🌐 Live Demo

**Frontend**: https://fintrack-finance-tracker.vercel.app/

**Backend API**: https://fintrack-finance-dashboard-backend.onrender.com

_(Note: Free Render tier may take 30-60 seconds to wake up)_

---

## 🔑 Default Admin Credentials

```
Email: admin@example.com
Password: admin123
```

> **Note**: Create this user manually or use seed script for first-time setup.

---

## 📊 API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Dashboard

- `GET /api/dashboard/summary`
- `GET /api/dashboard/categories`
- `GET /api/dashboard/trends`
- `GET /api/dashboard/recent`

### Records

- `GET /api/records` (with filters)
- `POST /api/records`
- `PATCH /api/records/:id`
- `DELETE /api/records/:id`

### Users (Admin Only)

- `GET /api/users`
- `POST /api/users`
- `PATCH /api/users/:id`
- `DELETE /api/users/:id`

---

## 🎯 Key Highlights

- Clean MVC + Service Layer architecture
- Proper input validation at multiple layers
- Consistent error handling and response format
- Responsive and modern UI
- Role-based UI rendering
- Soft delete for data safety

---

## 🧠 Design Decisions

- **JWT** for stateless authentication
- **MongoDB** for flexible financial data structure
- **Soft Delete** for audit and recovery
- **Service Layer** for clean separation of business logic
- **Context API** instead of Redux (keeps it simple)

---

## ⚠️ Known Limitations

- No pagination (suitable for small to medium data)
- No refresh token mechanism
- No file upload (receipts/documents)
- No password reset feature

---

## 🚀 Future Improvements

- Data visualization using Chart.js
- Implement pagination
- Add data export (CSV/PDF)
- Password reset functionality
- Dark mode support

---

## 👤 Author

**Saurabh Kumar**  
Full Stack Developer

---

**⭐ Star this repo if you found it helpful!**

---

**Project Status**: Complete & Production Ready

```

## 📄 License

This project is for educational and demonstration purposes.
```
