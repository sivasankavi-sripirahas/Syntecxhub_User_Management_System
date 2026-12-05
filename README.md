# User Management System REST API

A RESTful API built using **Node.js, Express.js, and MongoDB** to manage user accounts with secure authentication, authorization, and role-based access control.

## Project Repositories

### Backend Repository
[Syntecxhub User Management System – Backend](https://github.com/sivasankavi-sripirahas/Syntecxhub_User_Management_System)

### Frontend Repository
[Syntecxhub User Management System – Frontend](https://github.com/sivasankavi-sripirahas/Syntecxhub_User_Management_Frontend)

## Features

- User Registration
- User Login
- Password Hashing using bcryptjs
- Basic Authentication
- JWT (JSON Web Token) Authentication
- Role-Based Authorization (Admin and User)
- Get All Users
- Get Single User
- Create New Users (Admin only)
- Update User Details
- Delete Users (Admin only)
- User Statistics
- Protected API Routes
- Duplicate Email Validation
- MongoDB Database Integration

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- bcryptjs
- JSON Web Token (JWT)

### Frontend
- React.js
- JavaScript
- CSS

### API Testing
- Postman

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/users/register` | Register a new user |
| POST | `/api/users/login` | Login user |
| GET | `/api/users` | Get all users |
| GET | `/api/users/stats` | Get user statistics |
| POST | `/api/users` | Create a new user (Admin only) |
| GET | `/api/users/:id` | Get a single user |
| PUT | `/api/users/:id` | Update user details |
| DELETE | `/api/users/:id` | Delete a user (Admin only) |

## Authentication and Authorization

The API supports two authentication methods:

### 1. Basic Authentication
- Uses the registered email address as the username.
- Uses the original account password.
- Passwords are securely stored as hashed values using bcryptjs.

### 2. JWT Authentication
- Generates a JSON Web Token after successful login.
- The token is sent in the Authorization header using the Bearer token format.
- Protected routes verify the token before allowing access.

### Role-Based Authorization

The system supports two user roles:

- **Admin:** Can view, create, update, and delete users.
- **User:** Can access permitted user operations but cannot perform administrative actions.

Administrative operations are protected using role-based authorization middleware.

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/sivasankavi-sripirahas/Syntecxhub_User_Management_System.git
```

### 2. Navigate to the Project Folder

```bash
cd Syntecxhub_User_Management_System
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the backend project root directory and add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/user_management
JWT_SECRET=your_secret_key
```

Replace `your_secret_key` with a secure secret value.

### 5. Start MongoDB

Make sure your MongoDB service is running.

### 6. Start the Development Server

```bash
npm run dev
```

The backend API will run at:

`http://localhost:5000`

## API Testing with Postman

The API was tested using **Postman** to verify authentication, CRUD operations, authorization, and error handling.

### Tested Operations

1. Admin Basic Authentication – 200 OK
2. Normal User Basic Authentication – 200 OK
3. Get All Users – 200 OK
4. Get Single User – 200 OK
5. Admin Create User – 201 Created
6. Admin Update User – 200 OK
7. Admin Delete User – 200 OK
8. Normal User Create User – 403 Forbidden
9. Normal User Delete User – 403 Forbidden
10. Duplicate Email Validation – 409 Conflict

### Postman Testing Screenshots

All 10 Postman API testing screenshots are available in the following folder:

[View Postman Testing Screenshots](https://github.com/sivasankavi-sripirahas/Syntecxhub_User_Management_System/tree/main/Postman%20Testing%20Screenshots)

These screenshots demonstrate successful API responses, authentication, CRUD operations, role-based access control, and duplicate email validation.

## Project Structure

```text
Syntecxhub_User_Management_System/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── Postman Testing Screenshots/
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

*Note: The folder structure above is a general project overview. Adjust it if your actual folder names differ.*

## Internship Project

Developed as part of the **Syntecxhub Web Development Internship**.

This project demonstrates practical implementation of REST API development, database integration, authentication, authorization, and user management operations.

---

**Developed using Node.js, Express.js, MongoDB, and React.js.**