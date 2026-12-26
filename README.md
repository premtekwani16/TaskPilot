# 🚀 TaskPilot – Task Management SaaS

A full-stack task management application built using React, Node.js, Express and MongoDB.

## ✨ Features

- User registration and login
- JWT-based authentication
- Password hashing with bcrypt
- Protected dashboard
- User-specific task management
- Create, read, update and delete tasks
- Mark tasks as completed or pending
- Filter tasks by status
- Responsive user interface

## 🛠️ Tech Stack

**Frontend**
- React
- CSS
- React Router
- Axios
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## 📁 Project Structure

```text
project-1-task-management/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── frontend/
│   └── src/
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone repository

```bash
git clone https://github.com/premtekwani16/TaskPilot.git
cd TaskPilot
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret
```

Start backend:

```bash
node server.js
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## 🔐 Security

- Passwords are hashed before storage.
- Task routes require JWT authentication.
- Users can access and modify only their own tasks.
- Environment variables are excluded from Git.

## 👨‍💻 Author

**Prem Tekwani**

Made with ❤️ while learning full-stack development.