# 🚀 User Management System 

A full-stack **User Management System** built using:

- 🌐 HTML, CSS, JavaScript (Frontend)
- ⚙️ Spring Boot (Backend REST API)
- 🗄 SQLite (Database)
- 🔄 RESTful CRUD Operations
- 🧠 Layered Architecture (Controller → Service → Repository)

This project demonstrates complete integration between a frontend application and a real backend API with persistent database storage.

---

## 📌 Project Structure

user-management-system/
│
├── frontend/ → Static Web Application (HTML/CSS/JS)
├── backend/ → Spring Boot REST API with SQLite
└── README.md

---

# 🖥️ Frontend (Client Side)

Built using:
- HTML5
- CSS3 (Grid Layout + Modern UI)
- Vanilla JavaScript (Fetch API)

### Features:
- Get all users
- Get user by ID
- Add new user
- Update user
- Delete user
- Dynamic API response rendering

The frontend communicates with the backend at:
http://localhost:8080/api/users

---

# ⚙️ Backend (Server Side)

Built using:
- Spring Boot
- Spring Web
- Spring Data JPA
- SQLite Database

### Architecture:

Controller → Service → Repository → SQLite Database

### REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|------------|
| GET | /api/users | Get all users |
| GET | /api/users/{id} | Get user by ID |
| POST | /api/users | Create user |
| PUT | /api/users/{id} | Update user |
| DELETE | /api/users/{id} | Delete user |

---

# 🗄 Database

- Database: SQLite
- File: `users.db`
- Automatically created on application start
- Managed using Hibernate (JPA)

---


