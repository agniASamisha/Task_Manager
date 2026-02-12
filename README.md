# 📝 Task Manager Application

A Full Stack Task Manager application built using React, Node.js, Express, and MySQL with JWT Authentication.

---

## 🚀 Project Overview

This application allows users to:

- Register and Login securely
- Create tasks
- View their own tasks
- Delete tasks
- Access protected dashboard routes
- Logout securely

Authentication is handled using JSON Web Token (JWT).

---

## 🛠 Tech Stack

### Frontend
- React JS
- React Router DOM
- Context API
- Axios
- Tailwind CSS

### Backend
- Node.js
- Express.js
- MySQL
- JWT (JSON Web Token)
- bcrypt (Password hashing)
- CORS

---

## 🔐 Authentication Flow

1. User registers an account
2. User logs in
3. Server generates JWT token
4. Token is stored in localStorage
5. Protected routes verify token using middleware
6. Logout removes token

---

## 📂 Project Structure

### Frontend

### Backend