# Library Management System

A comprehensive, production-ready Library Management System website with a React frontend, Node.js backend, and PostgreSQL database.

## 🌟 Project Overview

This project is a full-stack web application that provides a platform for managing a library's catalog, users, and borrowing activities. It features role-based access control for Admins and Members, a secure authentication system, and a rich set of features for both user types.

### Core Features:
- **User Roles:** Admin and Member with distinct permissions.
- **Authentication:** Secure user signup, login, and password management with JWT.
- **Book Catalog:** Publicly browsable book list with search and filtering capabilities.
- **Borrowing Workflow:** Members can request to borrow books, and Admins can approve or decline these requests. The system tracks due dates and returns.
- **Admin Dashboard:** A powerful interface for Admins to perform CRUD operations on books, manage all users, and view the entire borrowing history.
- **Member Dashboard:** A personalized space for Members to view their currently borrowed books and borrowing history.

## 🛠️ Tech Stack

- **Frontend:** React, TypeScript, Material-UI, Formik, Yup
- **Backend:** Node.js, Express.js, TypeScript, TypeORM
- **Database:** PostgreSQL
- **Authentication:** JSON Web Tokens (JWT)
- **Testing:** Jest, Supertest, React Testing Library
- **CI/CD:** GitHub Actions

## 📂 Project Structure

The project is organized as a monorepo with two main packages: `frontend` and `backend`.

```
/
├── .github/workflows/      # CI/CD pipelines
├── backend/                # Node.js/Express.js backend
│   ├── src/
│   │   ├── config/         # TypeORM, Winston logger
│   │   ├── controllers/    # Request handlers
│   │   ├── middleware/     # Custom middleware (auth, error handling)
│   │   ├── models/         # TypeORM entities
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   └── utils/          # Utility functions, validation schemas
│   └── ...
├── database/               # Database schema and migrations
│   └── migrations/
├── frontend/               # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── contexts/       # React contexts (e.g., AuthContext)
│   │   ├── hooks/          # Custom React hooks
│   │   ├── models/         # Frontend-specific data models (enums)
│   │   ├── pages/          # Page components
│   │   ├── services/       # API integration (axios)
│   │   └── utils/          # Utility functions
│   └── ...
├── tests/                  # Integration tests
│   └── backend/
└── ...
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18.x or later)
- npm (v9.x or later)
- PostgreSQL
- Docker (optional, for running PostgreSQL)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/library-management-system.git
    cd library-management-system
    ```

2.  **Install all dependencies:**
    This command will install dependencies for both the `frontend` and `backend` workspaces.
    ```bash
    npm run install:all
    ```

3.  **Set up the database:**
    -   Create a PostgreSQL database.
    -   Copy the `.env.example` file in the `backend` directory to `.env`.
        ```bash
        cp backend/.env.example backend/.env
        ```
    -   Update `backend/.env` with your database connection details and JWT secrets.

4.  **Run database migrations:**
    This command, run from the root, executes the migrations located in the `database/migrations` directory.
    ```bash
    npm run backend:migration:run
    ```
    *(Note: The `backend:migration:run` script needs to be added to the root `package.json`)*


### Usage

1.  **Start the backend server:**
    ```bash
    npm run dev:backend
    ```
    The backend will be running on `http://localhost:3001`.

2.  **Start the frontend development server:**
    ```bash
    npm run dev:frontend
    ```
    The frontend will be running on `http://localhost:3000`.

## 🧪 Testing

The project includes unit and integration tests for the backend, and component tests for the frontend.

-   **Run all tests:**
    ```bash
    npm test
    ```

-   **Run backend tests only:**
    ```bash
    npm test --prefix backend
    ```

-   **Run frontend tests only:**
    ```bash
    npm test --prefix frontend
    ```

## 📈 API Documentation

The backend exposes a RESTful API. All routes are prefixed with `/api`.

*(A full OpenAPI/Swagger specification would be ideal here, but for brevity, here is a summary)*

-   **Authentication (`/auth`)**
    -   `POST /register`: Register a new user.
    -   `POST /login`: Log in and receive JWT tokens.
-   **Books (`/books`)**
    -   `GET /`: Get a list of all books.
    -   `GET /:id`: Get details for a single book.
    -   `POST /`: (Admin) Create a new book.
    -   `PUT /:id`: (Admin) Update a book.
    -   `DELETE /:id`: (Admin) Delete a book.
-   **Users (`/users`)**
    -   `GET /`: (Admin) Get a list of all users.
    -   `GET /:id`: (Admin) Get details for a single user.
    -   `PUT /:id`: (Admin) Update a user's details (e.g., role).
-   **Borrowing (`/borrowings`)**
    -   `POST /request`: (Member) Request to borrow a book.
    -   `POST /:id/return`: (Member) Mark a borrowed book as returned.
    -   `GET /history`: (Admin) Get the entire borrowing history.
    -   `POST /:id/approve`: (Admin) Approve a pending borrow request.
    -   `POST /:id/reject`: (Admin) Reject a pending borrow request.

## 🏗️ Diagrams

### Database Schema (ERD)

```mermaid
erDiagram
    users {
        UUID id PK
        String username
        String email
        String password
        UserRole role
        String resetPasswordToken
        DateTime resetPasswordExpires
    }

    books {
        UUID id PK
        String title
        String author
        String genre
        String isbn
        Int quantity
        Int available
    }

    borrowing_records {
        UUID id PK
        DateTime borrowDate
        DateTime dueDate
        DateTime returnDate
        BorrowingStatus status
        UUID userId FK
        UUID bookId FK
    }

    users ||--o{ borrowing_records : "has"
    books ||--o{ borrowing_records : "is part of"
```

## ☁️ Deployment

The application is configured for deployment with GitHub Actions. The `.github/workflows/ci.yml` file defines a pipeline that:
1.  Installs dependencies.
2.  Lints the code.
3.  Runs all tests.
4.  Builds both the frontend and backend.

A production deployment would require additional steps, such as:
-   Building Docker images for the frontend and backend.
-   Pushing images to a container registry (e.g., Docker Hub, GCR).
-   Deploying to a cloud provider (e.g., AWS, Google Cloud, Vercel) using infrastructure-as-code (e.g., Terraform) or a platform-specific CLI.
-   Configuring environment variables and secrets securely in the production environment.
