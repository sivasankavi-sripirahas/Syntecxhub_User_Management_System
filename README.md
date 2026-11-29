
# User Management System REST API

A RESTful API built using Node.js, Express.js, and MongoDB to manage user accounts with secure authentication.

## Features

- User Registration
- User Login
- Password Hashing using bcrypt
- JWT Authentication
- Get All Users
- Get Single User
- Update User
- Delete User
- Protected API Routes

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- bcryptjs
- JSON Web Token (JWT)
- Postman

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/users/register | Register a new user |
| POST | /api/users/login | Login user |
| GET | /api/users | Get all users |
| GET | /api/users/:id | Get a single user |
| PUT | /api/users/:id | Update user |
| DELETE | /api/users/:id | Delete user |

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

All API endpoints were tested using Postman.

## Internship Project

Developed as part of the Syntecxhub Web Development Internship.
