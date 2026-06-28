# Job Portal Management System (Backend)

## 📌 Project Description

A RESTful Backend API for a Job Portal Management System built using Node.js, Express.js, and MongoDB.

This project allows users to register, login, search jobs, apply for jobs, and withdraw applications. Admins can create and manage job postings.

---

## 🚀 Features

### Authentication

- User Registration
- User Login
- JWT Authentication
- Password Hashing using bcrypt

### Authorization

- Protected Routes
- Admin-only Job Creation

### Job Management

- Create Job
- Get All Jobs
- Search Jobs

### Job Applications

- Apply for Job
- View Applied Jobs
- Withdraw Application

### Validation

- Input Validation using express-validator

### Database

- MongoDB with Mongoose

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- express-validator
- Postman

---

## 📁 Project Structure

```
config/
controllers/
middleware/
models/
routes/
utils/
validators/
server.js
package.json
```

---

## ⚙️ Installation

```bash
git clone <repository-url>
```

```bash
cd job-portal-management-system
```

```bash
npm install
```

Create a `.env` file:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jobPortalDB
JWT_SECRET=your_secret_key
```

Run the project:

```bash
npm run dev
```

---

## 📡 API Endpoints

### Authentication

- POST `/api/auth/register`
- POST `/api/auth/login`

### Jobs

- POST `/api/jobs`
- GET `/api/jobs`
- GET `/api/jobs/search`

### Applications

- POST `/api/applications/:jobId`
- GET `/api/applications/my-applications`
- DELETE `/api/applications/:jobId`

---

## 👨‍💻 Author

**Aryan Bhatt**

Backend Developer (MERN Stack)
