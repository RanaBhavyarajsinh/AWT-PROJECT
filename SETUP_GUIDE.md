# RB E-Commerce - Complete Setup Guide

## 🎯 Project Overview

Full-stack e-commerce application with:
- **Frontend:** React with React Router
- **Backend:** Node.js + Express
- **Database:** MongoDB
- **Admin Panel:** Complete management dashboard

---

## 🚀 Running the Application

### Terminal 1 - Backend Server (Port 5000)

```bash
cd backend
npm install
npm start
```

Expected output:
```
🚀 Server running on http://localhost:5000
📍 API Base URL: http://localhost:5000/api
✅ MongoDB connected successfully
Database: ecommerce_db
```

### Terminal 2 - Frontend Server (Port 3001)

```bash
cd d:\AWT PROJECT
npm run dev
```

Expected output:
```
VITE v4.5.14 ready in 187 ms
➜ Local: http://localhost:3001/
```

---

## 📱 Application URLs

| Section | URL | Features |
|---------|-----|----------|
| **Home Page** | http://localhost:3001/ | Welcome, product showcase, navigation |
| **Products** | http://localhost:3001/products | Browse all products |
| **Product Details** | http://localhost:3001/p1, p2, p3 | Product info, add to cart |
| **User Login** | http://localhost:3001/login | Login with MongoDB backend |
| **User Registration** | http://localhost:3001/register | Register new account, stored in MongoDB |
| **Shopping Cart** | http://localhost:3001/cart | View cart items |
| **Admin Panel** | http://localhost:3001/admin/ | Admin dashboard |

---

## 🔐 User Authentication

### Admin Login
- **URL:** http://localhost:3001/admin/
- **Username:** admin
- **Password:** admin123

### User Registration & Login
- **URL:** http://localhost:3001/register (Create account)
- **URL:** http://localhost:3001/login (Sign in)
- New accounts are stored in MongoDB database
- Passwords are hashed with bcryptjs

---

## 🗄️ MongoDB Database

### Connection
```
URL: mongodb://localhost:27017
Database: ecommerce_db
```

### User Collection
Stores registered user data with fields:
- name
- email (unique)
- phone
- password (hashed)
- gender
- address
- createdAt

### Connect MongoDB

**Make sure MongoDB is Running:**

1. **Using MongoDB Shell:**
   ```bash
   mongosh
   ```

2. **View Database:**
   ```bash
   use ecommerce_db
   db.users.find()
   ```

---

## 🔌 Backend API Endpoints

### Base URL
```
http://localhost:5000/api
```

### 1. User Registration
```
POST /api/auth/register

Request:
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "password123",
  "cpassword": "password123",
  "gender": "Male",
  "address": "123 Main Street, City"
}

Response:
{
  "success": true,
  "message": "Registration successful",
  "user": {
    "id": "507f...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### 2. User Login
```
POST /api/auth/login

Request:
{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": "507f...",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210"
  }
}
```

---

## 📁 Project Structure

```
d:\AWT PROJECT\
├── frontend (React App)
│   ├── index.html              # HTML entry
│   ├── main.jsx                # React entry point
│   ├── App.jsx                 # Main routing component
│   ├── users.jsx               # Home page
│   ├── user_login.jsx          # Login (connected to backend)
│   ├── user_reg.jsx            # Register (connected to backend)
│   ├── products.jsx            # Products listing
│   ├── p1.jsx, p2.jsx, p3.jsx  # Product details
│   ├── cart.jsx                # Shopping cart
│   ├── styles/                 # CSS files
│   ├── admin/                  # Admin panel
│   │   ├── AdminApp.jsx
│   │   ├── AdminLogin.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── styles/
│   │   └── README.md
│   ├── package.json
│   ├── vite.config.js
│   └── README.md
│
└── backend (Node.js/Express)
    ├── server.js               # Express server
    ├── .env                    # Environment variables
    ├── models/
    │   └── User.js             # User schema
    ├── routes/
    │   └── auth.js             # Authentication routes
    ├── package.json
    └── README.md
```

---

## ✨ Key Features Implemented

### Frontend
✅ React components for all pages
✅ React Router for navigation
✅ Form validation
✅ API integration with backend
✅ User authentication
✅ Admin dashboard
✅ Responsive design
✅ Error handling

### Backend
✅ Express server
✅ MongoDB integration
✅ User registration with validation
✅ User login with password hashing
✅ Password encryption (bcryptjs)
✅ CORS enabled
✅ RESTful API
✅ Error handling

### Database
✅ MongoDB connected
✅ User collection with schema
✅ Unique email constraint
✅ Timestamps
✅ Data persistence

---

## 🛠️ Tech Stack

| Component | Technology |
|-----------|-----------|
| **Frontend** | React 18, React Router 6 |
| **Build Tool** | Vite 4 |
| **Backend** | Node.js, Express 4 |
| **Database** | MongoDB 5+ |
| **Authentication** | bcryptjs (password hashing) |
| **HTTP Client** | Fetch API |
| **Styling** | CSS3 |

---

## 🔍 Testing the Application

### Test User Registration
1. Go to http://localhost:3001/register
2. Fill form with valid details
3. Click "Register"
4. User data is stored in MongoDB
5. Redirected to login page

### Test User Login
1. Go to http://localhost:3001/login
2. Enter registered email and password
3. Click "Login"
4. User data retrieved from MongoDB
5. Redirected to home page

### Test Admin Dashboard
1. Go to http://localhost:3001/admin/
2. Login with: admin / admin123
3. Access Products, Users, Orders management

---

## 📝 Validation Rules

### Registration
- Name: Required, non-empty
- Email: Valid format, unique in database
- Phone: Exactly 10 digits
- Password: Minimum 6 characters
- Address: Minimum 10 characters
- Gender: Male/Female/Other

### Login
- Email: Required, valid format
- Password: Required, minimum 6 characters

---

## 🐛 Troubleshooting

### MongoDB Connection Failed
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Start MongoDB service
```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Port Already in Use
Backend on port 5000:
```bash
# Windows PowerShell
Get-Process | Where-Object {$_.Id -eq (Get-NetTCPConnection -LocalPort 5000).OwningProcess}
Stop-Process -Id <PID> -Force
```

### CORS Error
If you get CORS error, ensure:
1. Backend is running on port 5000
2. Frontend is running on port 3001
3. Each component is accessing correct URLs

---

## 🎓 Learning Resources

- React Router: https://reactrouter.com/
- Express.js: https://expressjs.com/
- MongoDB: https://www.mongodb.com/
- Vite: https://vitejs.dev/
- bcryptjs: https://github.com/dcodeIO/bcrypt.js

---

## 📞 Support

For issues or questions, check logs in:
- Backend: Terminal running `npm start`
- Frontend: Browser Console (F12)
- Database: MongoDB Compass or mongosh CLI

---

## 🎉 You're All Set!

Your full-stack e-commerce application is ready to use:
- Frontend with React components ✅
- Backend API with Express ✅
- MongoDB database integration ✅
- User authentication ✅
- Admin panel ✅

Start exploring! 🚀
