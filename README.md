# AUTHENTIX
## Secure Authentication and Role-Based Access Control System

A full-stack MERN application designed to provide secure user authentication, account management, and role-based access control. Authentix provides separate experiences for administrators and normal users while protecting sensitive operations through server-side authorization.

## Live Demo

**[Open AUTHENTIX — Live Application](https://authentix-three.vercel.app/)**

The deployed application is available online. User registration and login have been tested successfully.

---

## 1. Project Overview

Authentix is a web-based authentication and access control system developed using the MERN stack. It allows users to create accounts, securely log in, and access features according to their assigned roles.

The system provides two roles:

- **Admin:** Can view registered users, manage accounts, update user information, change roles, and delete users.
- **Normal User:** Can access their personal dashboard and view or update their own profile.

The application uses JWT authentication, bcrypt password hashing, protected routes, and backend role verification to secure user accounts and restricted resources.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB | Database |
| Express.js | Backend framework |
| React.js | Frontend interface |
| Node.js | Server-side runtime |
| Mongoose | MongoDB object modeling |
| JWT | Authentication and authorization |
| bcryptjs | Password hashing |
| Axios | API communication |
| React Router | Frontend navigation |
| CSS | User interface styling |

## 3. Key Features

### Authentication
- User registration and login.
- Frontend and backend input validation.
- Password and confirm-password matching.
- Duplicate email detection.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Appropriate success and error messages.

### Authorization and Security
- Protected frontend routes.
- Backend authentication middleware.
- Role-based access control.
- Admin-only API operations.
- Normal users cannot assign themselves the Admin role.
- Users cannot modify other users' accounts.
- Passwords are excluded from profile and user-list responses.
- Authenticated sessions end after 15 minutes of inactivity.
- JWT lifetime remains separate from the frontend inactivity policy.
- A new Vite development-server process clears existing demo authentication keys,
  while normal browser refreshes preserve the session.

### Admin Dashboard
- View registered users.
- View user information and assigned roles.
- Update user information.
- Change user roles.
- Delete user accounts.
- Confirmation before deleting users.

### Normal User Dashboard
- Access a personal dashboard.
- View account information.
- View assigned account role.
- Access the profile management page.
- Update personal information.
- Securely log out.

## 4. Project Structure

```text
Authentix/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── index.html
│   └── package.json
│
└── README.md
```

## 5. Installation and Setup

### Prerequisites

Make sure the following software is installed:

- Node.js and npm
- MongoDB
- Visual Studio Code

### Step 1: Open the Project

Open the `Authentix` project folder in Visual Studio Code.

### Step 2: Configure the Backend

Open a terminal and execute:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure the following variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/secureauth
JWT_SECRET=your_secret_key
```

Replace `your_secret_key` with a private and secure secret value. Do not share or commit the actual `.env` file.

### Step 3: Start the Backend Server

Run:

```bash
npm run dev
```

The backend server runs at:

`http://localhost:5000`

### Step 4: Configure the Frontend

Open a second terminal and execute:

```bash
cd frontend
npm install
```

### Step 5: Start the Frontend

Run:

```bash
npm run dev
```

Open the URL provided by Vite, usually:

`http://localhost:5173`

## 6. API Documentation

The application provides the following REST API endpoints:

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Authenticate a user | Public |
| POST | `/api/auth/reset-password` | Reset a password using the registered email address | Public (demonstration only) |
| GET | `/api/users/profile` | Retrieve personal profile | Authenticated |
| GET | `/api/users` | Retrieve all registered users | Admin |
| PUT | `/api/users/:id` | Update user information | Owner / Admin |
| DELETE | `/api/users/:id` | Delete a user account | Admin |

Protected endpoints require a valid JWT in the Authorization header:

```text
Authorization: Bearer <token>
```

## 7. Role-Based Access Control

The system enforces the following permissions:

| Functionality | Admin | Normal User |
|---|---|---|
| Register and Login | Yes | Yes |
| Access Personal Dashboard | Yes | Yes |
| View All Users | Yes | No |
| Update Own Profile | Yes | Yes |
| Update Other Users | Yes | No |
| Change User Roles | Yes | No |
| Delete Users | Yes | No |
| Access Admin Dashboard | Yes | No |

All restricted operations are verified on the backend, not only through frontend navigation.

## 8. Database Design

Authentix uses MongoDB with Mongoose for database management.

The User model contains the following fields:

| Field | Description |
|---|---|
| `fullName` | User's full name |
| `email` | Unique email address |
| `password` | Hashed user password |
| `role` | Admin or User |
| `createdAt` | Account creation timestamp |
| `updatedAt` | Last update timestamp |

The default role for newly registered accounts is `User`.

Passwords are hashed before storage and are never returned in user profile or user-list responses.

## 9. Security Implementation

The application implements several security measures:

1. **Password Hashing:** bcryptjs hashes passwords before they are stored in MongoDB.
2. **JWT Authentication:** JSON Web Tokens are used to authenticate users.
3. **Protected Routes:** Unauthorized users cannot access restricted resources.
4. **Role Verification:** Middleware checks whether a user has the required permissions.
5. **Server-Side Validation:** Backend validation prevents unauthorized or invalid requests.
6. **Role Protection:** Normal users cannot assign themselves administrator privileges during registration.
7. **Account Ownership:** Normal users can only update their own account information.
8. **Password Reset Limitation:** The demonstration password reset matches an email address but does not verify that the requester owns it. Anyone who knows a registered email address can change that account's password. This flow is not secure for production and must be replaced with ownership verification before deployment.

## 10. Testing

The application is intended to be tested for the following scenarios:

- Successful user registration.
- Duplicate email registration rejection.
- Password and confirm-password validation.
- Successful and unsuccessful login attempts.
- JWT authentication.
- Access to protected resources.
- Admin-only user management.
- Normal user restrictions.
- Profile update functionality.
- Prevention of unauthorized role changes.
- User deletion and confirmation.
- Logout and session termination.

## 11. User Interface

Authentix uses a clean black-and-white interface with a professional layout.

The application provides separate dashboards for administrators and normal users. The interface is designed to keep account information, user management, and authentication features organized and accessible.

## 12. Conclusion

Authentix demonstrates the implementation of secure authentication and role-based access control using the MERN stack. It combines frontend and backend validation, password hashing, JWT authentication, MongoDB database management, and role-based authorization.

The project provides a structured foundation for managing user accounts and protecting restricted application resources.

---

**Course:** Full Stack Development  
**Assignment:** Assignment 4  
**Project:** Authentix – Secure Authentication and Role-Based Access Control System