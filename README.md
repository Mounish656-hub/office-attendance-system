Here’s the updated **README.md** reflecting the fact that your backend is now inside the `backend` folder, with the corrected folder structure and scripts.

---

```markdown
# Office Attendance System

A Node.js + Express + MongoDB based backend for managing office attendance, leave requests, and admin approvals.  
This project demonstrates authentication, role-based access control, and CRUD APIs for employees and admins.

---

# Run Mongodb
net start MongoDB

---------------------------
## 🚀 Features
- **Authentication**
  - Register new users (Employee/Admin)
  - Login with JWT token
- **Attendance**
  - Mark attendance (present/absent)
  - View attendance history
- **Leave Management**
  - Apply for leave
  - View leave history
  - Cancel pending leave
- **Admin Approval**
  - View all pending leave requests
  - Approve leave
  - Reject leave

---

## 📂 Project Structure
```
office-attendance-system/
│── backend/
│   ├── server.js
│   ├── .env
│   ├── models/
│   │   ├── User.js
│   │   ├── Attendance.js
│   │   └── Leave.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── attendanceController.js
│   │   └── leaveController.js
│   ├── routes/
│   │   ├── authroute.js
│   │   ├── attendance.js
│   │   ├── leave.js
│   │   └── admin.js
│   └── middleware/
│       └── authMiddleware.js
│
│── package.json
│── README.md
```

---

## ⚙️ Setup Instructions
1. Clone the repository
   ```bash
   git clone <repo-url>
   cd office-attendance-system
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Configure environment variables in `backend/.env`
   ```
   MONGO_URI=mongodb://localhost:27017/attendanceDB
   PORT=5000
   JWT_SECRET=yourSecretKey
   ```
4. Start MongoDB
   ```bash
   mongod
   ```
5. Run the server
   ```bash
   npm start
   ```
   or for development (auto-restart):
   ```bash
   npm run dev
   ```

---

## 🔑 Authentication APIs

### Register
`POST /auth/register`
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/auth/register" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body '{"name":"Test User","email":"test@example.com","password":"Password123","role":"Employee"}'
```

### Login
`POST /auth/login`
```powershell
$loginResponse = Invoke-RestMethod -Uri "http://localhost:5000/auth/login" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body '{"email":"test@example.com","password":"Password123"}'

$token = $loginResponse.token
```

---

## 📌 Attendance APIs

### Mark Attendance
`POST /attendance/mark`
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/attendance/mark" `
  -Method POST `
  -Headers @{Authorization="Bearer $token"; "Content-Type"="application/json"} `
  -Body '{"status":"present"}'
```

### View Attendance History
`GET /attendance/history`
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/attendance/history" `
  -Method GET `
  -Headers @{Authorization="Bearer $token"}
```

---

## 📌 Leave Management APIs

### Apply Leave
`POST /leave/apply`
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/leave/apply" `
  -Method POST `
  -Headers @{Authorization="Bearer $token"; "Content-Type"="application/json"} `
  -Body '{"type":"sick","startDate":"2026-03-05","endDate":"2026-03-06","reason":"Fever"}'
```

### View Leave History
`GET /leave/history`
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/leave/history" `
  -Method GET `
  -Headers @{Authorization="Bearer $token"}
```

### Cancel Leave
`PUT /leave/:id/cancel`
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/leave/<leaveId>/cancel" `
  -Method PUT `
  -Headers @{Authorization="Bearer $token"}
```

---

## 📌 Admin APIs

### Register Admin
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/auth/register" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body '{"name":"Admin User","email":"admin@example.com","password":"AdminPass123","role":"Admin"}'
```

### Login as Admin
```powershell
$adminLogin = Invoke-RestMethod -Uri "http://localhost:5000/auth/login" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body '{"email":"admin@example.com","password":"AdminPass123"}'

$adminToken = $adminLogin.token
```

### View Pending Leaves
`GET /admin/leaves`
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/admin/leaves" `
  -Method GET `
  -Headers @{Authorization="Bearer $adminToken"}
```

### Approve Leave
`PUT /admin/leaves/:id/approve`
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/admin/leaves/<leaveId>/approve" `
  -Method PUT `
  -Headers @{Authorization="Bearer $adminToken"}
```

### Reject Leave
`PUT /admin/leaves/:id/reject`
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/admin/leaves/<leaveId>/reject" `
  -Method PUT `
  -Headers @{Authorization="Bearer $adminToken"}
```

---

## ⏳ Pending Features to update in Readme file
- **Frontend Integration** (React forms for employees + admin dashboard)
- **Reports & Dashboard** (attendance summaries, leave statistics, exports)
- **Validation & Error Handling** (prevent overlapping leaves, better messages)

---

## 📝 Notes
- Employees can only access their own attendance and leave records.
- Admins have elevated privileges to view and manage all leave requests.
- JWT tokens must be included in the `Authorization` header for protected routes.
```

---
