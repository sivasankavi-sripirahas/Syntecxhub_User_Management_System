# User Management System REST API

A RESTful API built using Node.js, Express.js, and MongoDB to manage user accounts with secure authentication and role-based access control.

## Project Repositories

### Backend Repository
https://github.com/sivasankavi-sripirahas/Syntecxhub_User_Management_System

### Frontend Repository
https://github.com/sivasankavi-sripirahas/Syntecxhub_User_Management_Frontend

## Features

- User Registration
- User Login
- Password Hashing using bcryptjs
- Basic Authentication
- JWT Authentication
- Role-Based Authorization (Admin and User)
- Get All Users
- Get Single User
- Create New Users (Admin only)
- Update User Details
- Delete Users (Admin only)
- Protected API Routes
- Duplicate Email Validation
- MongoDB Database Integration

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- bcryptjs
- JSON Web Token (JWT)
- Postman
- React.js (Frontend)

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/users/register | Register a new user |
| POST | /api/users/login | Login user |
| GET | /api/users | Get all users |
| GET | /api/users/stats | Get user statistics |
| POST | /api/users | Create a new user (Admin only) |
| GET | /api/users/:id | Get a single user |
| PUT | /api/users/:id | Update user details |
| DELETE | /api/users/:id | Delete a user (Admin only) |

## Authentication

The API supports two authentication methods:

- **Basic Authentication:** Uses registered email and password.
- **JWT Authentication:** Uses a Bearer token generated after successful login.

Role-based authorization restricts administrative operations to Admin users.

## Installation

1. Clone the repository:

   `git clone https://github.com/sivasankavi-sripirahas/Syntecxhub_User_Management_System.git`

2. Navigate to the project folder:

   `cd Syntecxhub_User_Management_System`

3. Install dependencies:

   `npm install`

4. Create a `.env` file and add:

   `PORT=5000`

   `MONGO_URI=mongodb://127.0.0.1:27017/user_management`

   `JWT_SECRET=your_secret_key`

5. Start the development server:

   `npm run dev`

## Testing

API endpoints and authentication were tested using Postman.

Tested operations include:

- User Registration and Login
- Basic Authentication
- JWT Authentication
- Create, Read, Update, and Delete operations
- Admin and Normal User authorization
- Duplicate Email Validation

## Internship Project

Developed as part of the Syntecxhub Web Development Internship.