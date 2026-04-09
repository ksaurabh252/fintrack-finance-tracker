# 💰 FinTrack Frontend — Financial Dashboard

A modern React-based frontend for managing personal finances with role-based access control. Built with **React**, **Tailwind CSS**, and **Axios**.

---

## ✨ Features

- ✅ User authentication (Register/Login) with JWT
- ✅ Dashboard with financial summary, recent activity, and trends (Analyst/Admin)
- ✅ Financial records CRUD with filters (type, category, date range)
- ✅ User management (Admin only)
- ✅ Role-based access control (Viewer, Analyst, Admin)
- ✅ Smart navbar (auto-adapts based on login status)
- ✅ Responsive design with Tailwind CSS
- ✅ Form validation and error handling

---

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **React Router v6** - Routing
- **Tailwind CSS** - Styling
- **Axios** - API calls
- **Context API** - State management

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Layout.jsx              # Main layout wrapper
│   ├── Loading.jsx             # Loading spinner
│   ├── Modal.jsx               # Reusable modal
│   ├── Navbar.jsx              # Smart navbar
│   ├── ProtectedRoute.jsx      # Auth protection
│   ├── RecordFilters.jsx       # Record filters
│   ├── RecordForm.jsx          # Record form
│   ├── RoleProtectedRoute.jsx  # Role protection
│   ├── SummaryCard.jsx         # Dashboard card
│   └── UserForm.jsx            # User form
├── context/
│   └── AuthContext.jsx         # Auth state
├── pages/
│   ├── Dashboard.jsx           # Dashboard page
│   ├── Home.jsx                # Landing page
│   ├── Login.jsx               # Login page
│   ├── Records.jsx             # Records management
│   ├── Register.jsx            # Registration page
│   └── Users.jsx               # User management
├── services/
│   └── api.js                  # Axios config
├── App.jsx                     # Main app
├── main.jsx                    # Entry point
└── index.css                   # Global styles
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v16+
- Backend API running (see backend README)

### Installation

```bash
# Clone and install
git clone <repository-url>
cd fintrack-frontend
npm install

# Create .env file
echo "VITE_API_BASE_URL=http://localhost:5000/api" > .env

# Start dev server
npm run dev

# Open http://localhost:5173
```

---

## 🔐 Environment Setup

Create `.env` in root:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

For production (deployed backend):

```env
VITE_API_BASE_URL=https://your-backend.onrender.com/api
```

---

## 📜 Available Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |

---

## 📄 Pages Overview

### Public Pages

**Home (`/`)** - Landing page with features and role descriptions

**Login (`/login`)** - Email/password login with validation

**Register (`/register`)** - Create account with role selection

### Protected Pages

**Dashboard (`/dashboard`)** - Financial summary, trends, recent activity (Analyst/Admin only)

**Records (`/records`)** - View/manage financial records with filters (All users, CRUD for Admin only)

**Users (`/users`)** - User management with CRUD operations (Admin only)

---

## 🔒 Role-Based Access Control

### Roles

- **Viewer** - View records only
- **Analyst** - View records + Dashboard
- **Admin** - Full access (records, dashboard, users)

### Access Matrix

| Feature                 | Viewer | Analyst | Admin |
| ----------------------- | ------ | ------- | ----- |
| View Records            | ✅     | ✅      | ✅    |
| Add/Edit/Delete Records | ❌     | ❌      | ✅    |
| Dashboard               | ❌     | ✅      | ✅    |
| User Management         | ❌     | ❌      | ✅    |

### UI Behavior

- Navbar links shown based on role
- Action buttons (Add/Edit/Delete) hidden for non-admin
- Auto-redirect if accessing unauthorized page

---

## 🔌 API Integration

### Axios Configuration (`services/api.js`)

**Auto-attach token to requests:**

```javascript
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

**Auto-logout on token expiry:**

```javascript
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/";
    }
    return Promise.reject(error);
  },
);
```

### Main Endpoints

- `POST /auth/register` - Register user
- `POST /auth/login` - Login user
- `GET /dashboard/summary` - Financial summary
- `GET /dashboard/categories` - Category breakdown
- `GET /dashboard/trends` - Monthly trends
- `GET /dashboard/recent` - Recent activity
- `GET /records` - Get records (with filters)
- `POST /records` - Create record
- `PATCH /records/:id` - Update record
- `DELETE /records/:id` - Delete record
- `GET /users` - Get users
- `POST /users` - Create user
- `PATCH /users/:id` - Update user
- `DELETE /users/:id` - Delete user

---

## 📦 Build and Deployment

### Build for Production

```bash
npm run build
```

Output: `dist/` folder

### Deploy to Netlify

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

### Environment Variables

Set on hosting platform:

```
VITE_API_BASE_URL= https://fintrack-finance-dashboard-backend.onrender.com/
```

---

## 🎯 Key Features Explained

### Form Validation

**User Forms:**

- Name: 2-50 characters
- Email: Valid format
- Password: Min 6 characters

**Record Forms:**

- Amount: Positive number
- Type: income/expense
- Category: Predefined list
- Date: Required

### Formatting

- **Currency**: Indian Rupee format (₹5,000)
- **Dates**: Readable format (15 Jan 2025)

---

## 🧠 Design Decisions

### Why Tailwind CSS?

- Fast development with utility classes
- Consistent design system
- Responsive by default

---

## 🔍 Assumptions

- Backend runs on configured URL
- JWT tokens expire after 24 hours
- Categories are fixed (not customizable)
- Soft delete used (data retained)
- Single role per user
- INR currency

---

## 🐛 Known Limitations

- No refresh token mechanism
- No pagination (loads all records)
- No offline support
- No real-time updates
- No password reset feature

---

## 📞 Troubleshooting

**App not loading?**

- Check if backend is running
- Verify `.env` file is configured
- Check browser console for errors
- Inspect network tab for API failures

**401 Errors?**

- Token may have expired - try logging in again
- Check backend is accessible

**Can't see dashboard?**

- Viewer role doesn't have dashboard access
- Register as Analyst or Admin

---

## 👤 Author

**Saurabh Kumar**

---

**Enjoy using FinTrack! 💰📊**
