# 💰 FinTrack — Finance Dashboard Backend

A RESTful backend API for a finance dashboard system built with **Node.js**, **Express**, and **MongoDB**.

It provides secure user management, financial tracking, JWT authentication, and role-based access control — designed for scalability and clean architecture.

---

## ✨ Features

- 🔐 **Authentication & Security**
  - JWT-based authentication
  - Password hashing with bcrypt
  - Input validation (controller + schema level)

- 👥 **User Management**
  - User registration & login
  - Role-based access (Viewer, Analyst, Admin)
  - Admin-only user CRUD
  - Soft delete support

- 💸 **Financial Records**
  - Full CRUD for income & expenses
  - Advanced filtering (type, category, date range)
  - Automatic user linkage (createdBy)

- ⚙️ **System Design**
  - Centralized error handling
  - Consistent API response format
  - Modular architecture (MVC + services)

---

## 🛠️ Tech Stack

| Technology | Purpose               |
| ---------- | --------------------- |
| Node.js    | Runtime environment   |
| Express.js | Web framework         |
| MongoDB    | Database              |
| Mongoose   | ODM                   |
| JWT        | Authentication        |
| bcrypt     | Password hashing      |
| dotenv     | Environment variables |
| cors       | Cross-origin handling |
| nodemon    | Development tool      |

---

## 🌐 Live Demo

**Base URL:** `https://fintrack-finance-dashboard-backend.onrender.com/`

### Quick Test

```bash
# Health Check
curl https://fintrack-finance-dashboard-backend.onrender.com/

# Register a user
curl -X POST https://fintrack-finance-dashboard-backend.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name": "Test User", "email": "test@example.com", "password": "test123"}'

```

## 📁 Project Structure

```bash
finance-dashboard-backend/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── dashboard.controller.js
│   │   ├── record.controller.js
│   │   └── user.controller.js
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   ├── error.middleware.js
│   │   ├── role.middleware.js
│   │   └── validate.middleware.js
│   ├── models/
│   │   ├── record.model.js
│   │   └── user.model.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── dashboard.routes.js
│   │   ├── record.routes.js
│   │   └── user.routes.js
│   ├── services/
│   │   ├── record.service.js
│   │   └── user.service.js
│   ├── utils/
│   │   ├── apiResponse.js
│   │   └── constants.js
│   └── app.js
├── .env
├── .gitignore
├── package-lock.json
├── package.json
├── README.md
└── server.js


```

## 🚀 Getting Started

### 🔧 Prerequisites

- Node.js (v16+)
- MongoDB (local or Atlas)
- Git

### 📦 Installation

```bash
# Clone the repository
git clone https://github.com/ksaurabh252/FinTrack-Finance-Dashboard-Backend

cd fintrack-backend

# Install dependencies
npm install

# Start development server
npm run dev
```

🌐 Server runs at: **http://localhost:5000**

---

## 🔐 Environment Variables

Create a `.env` file in the root:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/finance_dashboard
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

---

## 📡 API Endpoints

### 🩺 Health Check

| Method | Endpoint | Description      | Auth |
| ------ | -------- | ---------------- | ---- |
| GET    | `/`      | API health check | ❌   |

---

### 🔑 Authentication

| Method | Endpoint             | Description       | Auth |
| ------ | -------------------- | ----------------- | ---- |
| POST   | `/api/auth/register` | Register new user | ❌   |
| POST   | `/api/auth/login`    | Login & get token | ❌   |

#### 📝 Register Request

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "viewer"
}
```

#### 🔐 Login Request

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### ✅ Auth Response

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "viewer",
      "status": "active"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

👉 Use token in headers:

```
Authorization: Bearer <token>
```

---

## 👤 User Management

### Create User

```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "password": "jane123",
  "role": "analyst",
  "status": "active"
}
```

### Update User

```json
{
  "name": "Updated Name",
  "role": "admin",
  "status": "inactive"
}
```

---

## 💸 Financial Records

### Create Record

```json
{
  "amount": 5000,
  "type": "income",
  "category": "salary",
  "date": "2025-01-15",
  "notes": "January salary"
}
```

👉 `createdBy` is automatically assigned from the authenticated user.

### Update Record

```json
{
  "amount": 5500,
  "notes": "Updated salary amount"
}
```

#### Recent Activity

```
GET /api/dashboard/recent         → last 10 records (default)
GET /api/dashboard/recent?limit=5 → last 5 records
```

---

## 🔒 Role-Based Access Control

### Roles

| Role    | Description                           |
| ------- | ------------------------------------- |
| Viewer  | Can only view financial records       |
| Analyst | Can view records and access dashboard |
| Admin   | Full access to everything             |

| Action         | Viewer | Analyst | Admin |
| -------------- | ------ | ------- | ----- |
| Register/Login | ✅     | ✅      | ✅    |
| View Records   | ✅     | ✅      | ✅    |
| Create Records | ❌     | ❌      | ✅    |
| Update Records | ❌     | ❌      | ✅    |
| Delete Records | ❌     | ❌      | ✅    |
| View Dashboard | ❌     | ✅      | ✅    |
| Manage Users   | ❌     | ❌      | ✅    |

---

## ⚙️ Request Flow

```
Request → Auth Middleware → Role Middleware → Controller → Service → Database
```

### 🚫 Access Errors

- No token → **401 Unauthorized**
- Invalid/expired token → **401 Unauthorized**
- Inactive user → **403 Forbidden**
- Insufficient role → **403 Forbidden**

---

## 🔍 Filtering Records

### Examples

```bash
GET /api/records?type=income
GET /api/records?type=expense&category=food
GET /api/records?startDate=2025-01-01&endDate=2025-01-31
GET /api/records?type=expense&category=food&startDate=2025-01-01&endDate=2025-12-31
```

✔ All filters are **optional** and can be **combined**:

---

## ⚠️ Error Handling

Handled cases include:

- Missing required fields
- Invalid email format
- Duplicate registrations
- Invalid MongoDB ObjectId
- Invalid enum values
- Expired/malformed JWT
- Inactive user access
- Custom service-layer errors

---

## 🧩 Assumptions & ⚖️ Trade-offs

### 🧩 Assumptions

- Default role = **Viewer**
- Each user has **one role only**
- Only **Admin manages records**
- Soft delete is used (`isDeleted: true`)
- Categories are predefined
- Record creator (`createdBy`) is set from **JWT token**, not request body

---

### ⚖️ Trade-offs

- **JWT over sessions** → Stateless and easier to scale horizontally
- **MongoDB over SQL** → Flexible schema for evolving financial data
- **Soft delete over hard delete** → Enables recovery and audit trails (but increases storage usage)
- **Service layer architecture** → Cleaner separation of concerns (adds slight complexity)
- **Manual validation over libraries** → Full control, no dependency (but more boilerplate code)
- **Role stored in JWT** → Avoids DB query per request (but requires re-login after role changes)

---

## 📌 Notes

- Clean architecture (MVC + Service layer)
- Easy to extend (add roles, features, filters)
- Designed for production-ready scalability

💡 Built for learning, scalability, and real-world backend design.
