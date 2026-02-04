# Library Management System - MERN Stack

A full-stack Library Management System built with React, Node.js, Express, and Local Storage-based persistence. Features user authentication, role-based access control, book management, customer management, and borrow/return functionality with automatic late penalty calculation.

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [Default Credentials](#default-credentials)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [How Persistence Works](#how-persistence-works)
- [Key Implementation Details](#key-implementation-details)
- [Testing Guide](#testing-guide)
- [Troubleshooting](#troubleshooting)

---

## Features

### Authentication & Authorization
-JWT-based authentication
-Role-based access control (Admin & Employee)
-Protected routes with middleware
-Secure password hashing with bcrypt

### User Management (Admin Only)
-Create, read, update, delete employees
-Role assignment (Admin/Employee)
-Email uniqueness validation

### Book Management
-Complete CRUD operations
-Real-time search by title, author, ISBN, category
-Availability tracking (availableCopies/totalCopies)
-ISBN uniqueness validation
-Client-side filtering with useMemo

### Customer Management
-Create, read, update customers
-Phone or email required validation
-Contact information management

### Borrow & Return System
-Borrow books with automatic stock management
-Due date tracking (14-day default)
-Return processing
-Automatic penalty calculation ($2/day for late returns)
-Active/returned status filtering
-Overdue highlighting

---

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **jsonwebtoken** - JWT authentication
- **bcryptjs** - Password hashing
- **node-localstorage** - Local Storage simulation
- **dotenv** - Environment variables
- **cors** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **React Router DOM** - Client-side routing
- **Modern Hooks** - useState, useEffect, useMemo, useCallback

### Persistence
- **Local Storage** - Simulated database (backend)
- File-based storage in `backend/src/data/`
- JSON format for all data

---

## Prerequisites

Before you begin, ensure you have installed:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org)
- **npm** (comes with Node.js)
- **Git** - [Download here](https://git-scm.com)
- **Code Editor** (VS Code recommended) - [Download here](https://code.visualstudio.com)

Verify installations:
```bash
node --version   # Should show v14.x.x or higher
npm --version    # Should show 6.x.x or higher
git --version    # Should show version number
```

---

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd library-management-system
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
# Copy the following content:
```

Create `backend/.env` file:
```env
PORT=5000
JWT_SECRET=your-super-secret-key-change-this-in-production-12345
NODE_ENV=development
```

### 3. Frontend Setup

```bash
# Open a new terminal
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
```

---

## Running the Application

### Start Backend Server

```bash
# In backend directory
cd backend
npm run dev
```

Expected output:
```
 Seeding database...
✓ Users seeded (admin@example.com / password)
✓ Books collection initialized
✓ Customers collection initialized
✓ Borrows collection initialized
✓ Database seeding complete!

 Server running on port 5000
```

The backend will be available at: `http://localhost:5000`

### Start Frontend Application

```bash
# In a new terminal, in frontend directory
cd frontend
npm start
```

Expected output:
```
Compiled successfully!

You can now view library-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

The app will automatically open in your browser at: `http://localhost:3000`

---

## Default Credentials

The system comes with pre-seeded test accounts:

### Admin Account
- **Email:** `admin@example.com`
- **Password:** `password`
- **Permissions:** Full access (all features + user management)

### Employee Account (for testing)
- **Email:** `employee@example.com`
- **Password:** `password`
- **Permissions:** All features except user management

---

## Project Structure

```
library-management-system/
│
├── backend/                          # Backend server
│   ├── src/
│   │   ├── config/
│   │   │   └── seed.js              # Database seeding
│   │   ├── controllers/
│   │   │   ├── authController.js    # Authentication logic
│   │   │   ├── userController.js    # User CRUD operations
│   │   │   ├── bookController.js    # Book CRUD operations
│   │   │   ├── customerController.js # Customer CRUD operations
│   │   │   └── borrowController.js  # Borrow/return logic
│   │   ├── middleware/
│   │   │   └── auth.js              # JWT authentication & authorization
│   │   ├── routes/
│   │   │   ├── authRoutes.js        # Auth endpoints
│   │   │   ├── userRoutes.js        # User endpoints
│   │   │   ├── bookRoutes.js        # Book endpoints
│   │   │   ├── customerRoutes.js    # Customer endpoints
│   │   │   └── borrowRoutes.js      # Borrow endpoints
│   │   ├── storage/
│   │   │   └── db.js                # Local Storage wrapper
│   │   ├── data/                    # Data files (auto-generated)
│   │   │   ├── users                # User data
│   │   │   ├── books                # Book data
│   │   │   ├── customers            # Customer data
│   │   │   └── borrows              # Borrow data
│   │   └── server.js                # Express server entry point
│   ├── .env                         # Environment variables
│   ├── .gitignore
│   └── package.json
│
└── frontend/                         # React frontend
    ├── src/
    │   ├── components/
    │   │   ├── Layout.js            # Main layout with navigation
    │   │   └── PrivateRoute.js      # Protected route wrapper
    │   ├── pages/
    │   │   ├── Login.js             # Login page
    │   │   ├── Dashboard.js         # Dashboard with stats
    │   │   ├── Books.js             # Book management
    │   │   ├── Customers.js         # Customer management
    │   │   ├── Transactions.js      # Borrow/return management
    │   │   └── Users.js             # User management (Admin only)
    │   ├── services/
    │   │   └── api.js               # API client with axios-like fetch
    │   ├── App.js                   # Root component with routing
    │   ├── App.css                  # Styling
    │   ├── index.js                 # React entry point
    │   └── index.css                # Global styles
    ├── public/
    │   └── index.html
    ├── .gitignore
    └── package.json
```

---

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### POST `/auth/login`
Login and receive JWT token

**Request:**
```json
{
  "email": "admin@example.com",
  "password": "password"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "1",
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "ADMIN",
    "createdAt": "2024-02-03T12:00:00.000Z"
  }
}
```

#### GET `/auth/me`
Get current user information

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": "1",
  "name": "Admin User",
  "email": "admin@example.com",
  "role": "ADMIN",
  "createdAt": "2024-02-03T12:00:00.000Z"
}
```

---

### User Endpoints (Admin Only)

#### GET `/users`
List all users

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "id": "1",
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "ADMIN",
    "createdAt": "2024-02-03T12:00:00.000Z"
  },
  {
    "id": "2",
    "name": "John Employee",
    "email": "employee@example.com",
    "role": "EMPLOYEE",
    "createdAt": "2024-02-03T12:00:00.000Z"
  }
]
```

#### POST `/users`
Create a new user

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "securePassword123",
  "role": "EMPLOYEE"
}
```

**Response:**
```json
{
  "id": "1675432100000",
  "name": "Jane Doe",
  "email": "jane@example.com",
  "role": "EMPLOYEE",
  "createdAt": "2024-02-03T15:30:00.000Z"
}
```

#### PUT `/users/:id`
Update an existing user

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "name": "Jane Smith",
  "email": "jane.smith@example.com",
  "role": "ADMIN"
}
```

#### DELETE `/users/:id`
Delete a user

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "message": "User deleted successfully"
}
```

---

### Book Endpoints

#### GET `/books`
List all books with optional search

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `search` (optional) - Search by title, author, ISBN, or category

**Example:**
```
GET /api/books?search=Harry Potter
```

**Response:**
```json
[
  {
    "id": "1675432100000",
    "title": "Harry Potter and the Sorcerer's Stone",
    "author": "J.K. Rowling",
    "isbn": "9780439708180",
    "category": "Fiction",
    "totalCopies": 5,
    "availableCopies": 3,
    "createdAt": "2024-02-03T15:30:00.000Z"
  }
]
```

#### GET `/books/:id`
Get a single book by ID

**Headers:**
```
Authorization: Bearer <token>
```

#### POST `/books`
Create a new book

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "isbn": "9780743273565",
  "category": "Classic",
  "totalCopies": 3
}
```

**Response:**
```json
{
  "id": "1675432200000",
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "isbn": "9780743273565",
  "category": "Classic",
  "totalCopies": 3,
  "availableCopies": 3,
  "createdAt": "2024-02-03T15:35:00.000Z"
}
```

#### PUT `/books/:id`
Update a book

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "title": "The Great Gatsby (Updated Edition)",
  "totalCopies": 5
}
```

#### DELETE `/books/:id`
Delete a book

**Headers:**
```
Authorization: Bearer <token>
```

**Note:** Cannot delete books that are currently borrowed.

---

### Customer Endpoints

#### GET `/customers`
List all customers

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "id": "1675432300000",
    "fullName": "John Smith",
    "email": "john.smith@email.com",
    "phone": "+1234567890",
    "createdAt": "2024-02-03T15:40:00.000Z"
  }
]
```

#### GET `/customers/:id`
Get a single customer

#### POST `/customers`
Create a new customer

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "fullName": "Jane Doe",
  "email": "jane.doe@email.com",
  "phone": "+1987654321"
}
```

**Note:** At least one of email or phone must be provided.

#### PUT `/customers/:id`
Update a customer

#### DELETE `/customers/:id`
Delete a customer (optional feature)

---

### Borrow Endpoints

#### GET `/borrows`
List all borrow transactions

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `status` (optional) - Filter by status: `active` or `returned`

**Example:**
```
GET /api/borrows?status=active
```

**Response:**
```json
[
  {
    "id": "1675432400000",
    "customerId": "1675432300000",
    "customerName": "John Smith",
    "bookId": "1675432100000",
    "bookTitle": "Harry Potter and the Sorcerer's Stone",
    "borrowedAt": "2024-02-03T15:45:00.000Z",
    "dueAt": "2024-02-17T15:45:00.000Z",
    "returnedAt": null,
    "penaltyAmount": 0,
    "status": "active"
  }
]
```

#### POST `/borrows`
Borrow a book

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "customerId": "1675432300000",
  "bookId": "1675432100000"
}
```

**Response:**
```json
{
  "id": "1675432400000",
  "customerId": "1675432300000",
  "customerName": "John Smith",
  "bookId": "1675432100000",
  "bookTitle": "Harry Potter and the Sorcerer's Stone",
  "borrowedAt": "2024-02-03T15:45:00.000Z",
  "dueAt": "2024-02-17T15:45:00.000Z",
  "returnedAt": null,
  "penaltyAmount": 0,
  "status": "active"
}
```

**Business Rules:**
- Book must have availableCopies > 0
- Customer cannot borrow the same book twice simultaneously
- Due date is automatically set to 14 days from borrow date

#### POST `/borrows/:id/return`
Return a borrowed book

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": "1675432400000",
  "customerId": "1675432300000",
  "customerName": "John Smith",
  "bookId": "1675432100000",
  "bookTitle": "Harry Potter and the Sorcerer's Stone",
  "borrowedAt": "2024-02-03T15:45:00.000Z",
  "dueAt": "2024-02-17T15:45:00.000Z",
  "returnedAt": "2024-02-20T10:00:00.000Z",
  "penaltyAmount": 6,
  "status": "returned",
  "daysLate": 3
}
```

**Penalty Calculation:**
- If returned on or before dueAt: $0
- If returned after dueAt: $2 per late day
- Calculation: `Math.ceil((returnedAt - dueAt) / (1000 * 60 * 60 * 24)) * 2`

---

## How Persistence Works

### Overview

This project uses **Local Storage simulation** on the backend instead of a traditional database like MongoDB. This approach was chosen for simplicity and to eliminate database installation requirements while maintaining a realistic API-driven architecture.

### Implementation Details

#### 1. Storage Layer (`backend/src/storage/db.js`)

The `db.js` file creates a wrapper around `node-localstorage` that:
- Provides a simple key-value storage interface
- Automatically handles JSON serialization/deserialization
- Persists data to files in the `backend/src/data/` directory
- Mimics browser localStorage API

```javascript
// Example usage
const books = db.getItem('books');  // Reads from data/books file
db.setItem('books', updatedBooks);  // Writes to data/books file
```

#### 2. Data Storage Format

Each collection is stored as a separate file:

```
backend/src/data/
├── users          # Array of user objects
├── books          # Array of book objects
├── customers      # Array of customer objects
└── borrows        # Array of borrow transaction objects
```

Each file contains a JSON array:

**Example `data/books` file:**
```json
[
  {
    "id": "1675432100000",
    "title": "Harry Potter",
    "author": "J.K. Rowling",
    "isbn": "9780439708180",
    "category": "Fiction",
    "totalCopies": 5,
    "availableCopies": 3,
    "createdAt": "2024-02-03T15:30:00.000Z"
  },
  {
    "id": "1675432200000",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isbn": "9780743273565",
    "category": "Classic",
    "totalCopies": 3,
    "availableCopies": 3,
    "createdAt": "2024-02-03T15:35:00.000Z"
  }
]
```

#### 3. CRUD Operations Pattern

All data operations follow this pattern:

**Read:**
```javascript
const books = db.getItem('books') || [];
```

**Create:**
```javascript
const books = db.getItem('books') || [];
const newBook = { id: Date.now().toString(), ...bookData };
books.push(newBook);
db.setItem('books', books);
```

**Update:**
```javascript
const books = db.getItem('books') || [];
const index = books.findIndex(b => b.id === bookId);
books[index] = { ...books[index], ...updates };
db.setItem('books', books);
```

**Delete:**
```javascript
const books = db.getItem('books') || [];
const filteredBooks = books.filter(b => b.id !== bookId);
db.setItem('books', filteredBooks);
```

#### 4. Frontend-Backend Separation

**Important:** The frontend **NEVER** directly accesses the database. All data operations go through backend API endpoints.

```
Frontend          Backend           Storage
--------          -------           -------
React      -->    Express    -->    Local Storage
Components        Controllers       (data/ files)
```

**Example Flow:**
1. User clicks "Add Book" in React
2. Frontend sends POST request to `/api/books`
3. Backend controller validates data
4. Controller reads current books from storage
5. Controller adds new book
6. Controller saves updated books to storage
7. Backend sends response to frontend
8. Frontend updates UI

#### 5. ID Generation

IDs are generated using timestamps:

```javascript
const newId = Date.now().toString();
// Example: "1675432100000"
```

This ensures uniqueness as long as operations don't happen in the same millisecond.

#### 6. Data Initialization (Seeding)

On first run, the `seed.js` file creates:
- Admin and employee test accounts
- Empty collections for books, customers, and borrows

```javascript
// seed.js
if (!db.getItem('users')) {
  db.setItem('users', [adminUser, employeeUser]);
}
if (!db.getItem('books')) {
  db.setItem('books', []);
}
// ... etc
```

#### 7. Advantages of This Approach

 **No database installation** - Works immediately after npm install  
 **Simple to understand** - Just reading/writing JSON files  
 **Realistic API patterns** - Same RESTful design as with real DBs  
 **Easy debugging** - Can directly inspect data files  
 **Portable** - Works on any OS without configuration  

#### 8. Limitations to Be Aware Of

 **No transactions** - Can't rollback if multi-step operations fail  
 **No concurrent access** - Race conditions possible with simultaneous requests  
 **No query optimization** - Must load entire collection to filter  
 **File size limits** - Not suitable for thousands of records  
 **No relationships** - Must manually manage foreign keys  

#### 9. Migrating to a Real Database

To switch to MongoDB later, you would only need to:

1. Replace `db.js` with MongoDB connection
2. Update controller logic to use MongoDB queries
3. Keep all route definitions and middleware unchanged

Example:
```javascript
// Current (Local Storage)
const books = db.getItem('books');

// MongoDB version
const books = await Book.find();

// Controllers and routes stay the same!
```

---

## Key Implementation Details

### Authentication Flow

1. **Login:**
   - User sends email/password to `/api/auth/login`
   - Backend verifies credentials with bcrypt
   - Backend generates JWT token with user info
   - Frontend stores token in localStorage
   - Frontend includes token in all subsequent requests

2. **Protected Routes:**
   - Frontend checks for token before rendering protected pages
   - Backend verifies token on every API request
   - Invalid/expired tokens redirect to login

3. **Role-Based Access:**
   - JWT token contains user role (ADMIN/EMPLOYEE)
   - `requireAdmin` middleware blocks non-admin users from user management
   - Frontend hides/shows features based on role

### Late Penalty Calculation

**Business Rule:** $2 per day late

**Implementation:**
```javascript
const now = new Date();
const dueDate = new Date(borrow.dueAt);

if (now > dueDate) {
  const msLate = now - dueDate;
  const daysLate = Math.ceil(msLate / (1000 * 60 * 60 * 24));
  const penalty = daysLate * 2;
}
```

**Example:**
- Due: Feb 17, 2024
- Returned: Feb 20, 2024
- Days late: 3
- Penalty: $6

### Stock Management

**Borrow Book:**
```javascript
book.availableCopies -= 1;
// Validation: must be > 0 before borrowing
```

**Return Book:**
```javascript
book.availableCopies += 1;
```

###Client-Side Search

Books page uses `useMemo` for efficient filtering:

```javascript
const filteredBooks = useMemo(() => {
  return books.filter(book => 
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.isbn.includes(searchTerm) ||
    book.category.toLowerCase().includes(searchTerm.toLowerCase())
  );
}, [books, searchTerm]);
```

This re-computes only when `books` or `searchTerm` changes.

---

##Testing Guide

### Manual Testing Checklist

#### Authentication
- [ ] Login with admin credentials
- [ ] Login with employee credentials
- [ ] Login with invalid credentials (should fail)
- [ ] Logout and verify redirect to login
- [ ] Access protected page without login (should redirect)

#### User Management (Admin Only)
- [ ] Create a new employee user
- [ ] Try to create user with duplicate email (should fail)
- [ ] Update a user's information
- [ ] Delete a user
- [ ] Login as employee and verify user management is hidden

#### Book Management
- [ ] Add a new book
- [ ] Try to add book with duplicate ISBN (should fail)
- [ ] Search for book by title
- [ ] Search for book by author
- [ ] Search for book by ISBN
- [ ] Update book information
- [ ] Delete a book (ensure it's not borrowed)

#### Customer Management
- [ ] Add a new customer with email
- [ ] Add a new customer with phone only
- [ ] Try to add customer without email or phone (should fail)
- [ ] Update customer information

#### Borrow/Return Flow
- [ ] Borrow a book (verify availableCopies decreases)
- [ ] Try to borrow when availableCopies = 0 (should fail)
- [ ] Return a book on time (penalty = $0)
- [ ] Manually change dueAt in data file to past date
- [ ] Return overdue book (verify penalty calculation)
- [ ] Verify book availableCopies increases after return

#### UI/UX
- [ ] Verify loading states appear
- [ ] Verify error messages display correctly
- [ ] Verify empty states show when no data
- [ ] Test modal open/close
- [ ] Test form validation

---

##Troubleshooting

### Backend Issues

**Problem:** `Error: Cannot find module 'express'`

**Solution:**
```bash
cd backend
rm -rf node_modules
npm install
```

---

**Problem:** `Port 5000 is already in use`

**Solution:**

Option 1 - Kill the process using port 5000:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

Option 2 - Change the port in `.env`:
```env
PORT=5001
```

---

**Problem:** `JWT_SECRET is not defined`

**Solution:**

Ensure `backend/.env` file exists and contains:
```env
JWT_SECRET=your-super-secret-key-change-this-in-production-12345
```

---

### Frontend Issues

**Problem:** Blank white screen

**Solution:**

1. Check browser console (F12) for errors
2. Verify backend is running
3. Check that backend is on port 5000
4. Clear browser localStorage:
```javascript
localStorage.clear()
```

---

**Problem:** Network Error when logging in

**Solution:**

1. Verify backend is running on port 5000
2. Check browser console for CORS errors
3. Ensure backend has CORS enabled (it should by default)

---

**Problem:** "Invalid token" error

**Solution:**

1. Clear localStorage and log in again:
```javascript
localStorage.clear()
```
2. Verify JWT_SECRET is the same on backend
3. Token may have expired (24h lifetime)

---

### Data Issues

**Problem:** Want to reset all data

**Solution:**

1. Stop the backend server
2. Delete the `backend/src/data/` folder
3. Restart the backend (will re-seed)

```bash
cd backend/src
rm -rf data
cd ..
npm run dev
```

---

**Problem:** Data file corrupted

**Solution:**

1. Stop the backend
2. Delete the specific file in `backend/src/data/`
3. Restart backend
4. Re-add data through the UI

---

## License

This project is created for educational purposes.

---



