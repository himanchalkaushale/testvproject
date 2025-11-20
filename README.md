# Project Management API

A robust RESTful API for managing projects, teams, tasks, and collaboration, built with Node.js, Express, and PostgreSQL (via Prisma).

## 🚀 Features

- **Authentication**: Secure JWT-based authentication with Role-Based Access Control (RBAC) for Admin and User roles.
- **Project Management**: Create and manage hierarchical projects with start/end dates and status tracking.
- **Team Collaboration**: Manage teams and assign them to projects. Add members with specific roles.
- **Task Tracking**: Comprehensive task management with priorities, categories, and status workflows.
- **Dependencies**: Track task blockers and dependencies.
- **Collaboration**: Threaded comments and file attachments (via Multer) for tasks.
- **Analytics**: Real-time insights into project progress, task distribution, and time tracking.

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL (Supabase)
- **ORM**: Prisma
- **Authentication**: JSON Web Tokens (JWT) & bcryptjs
- **Validation**: express-validator
- **File Uploads**: Multer

## �️ Database Schema

The database is normalized and handles complex relationships like hierarchical projects and task dependencies.

```mermaid
erDiagram
    User ||--o{ Project : "owns"
    User ||--o{ TeamMember : "member of"
    User ||--o{ Task : "created"
    User ||--o{ TaskAssignee : "assigned to"
    User ||--o{ Comment : "wrote"
    
    Project ||--o{ Project : "sub-projects"
    Project ||--o{ ProjectTeam : "assigned teams"
    Project ||--o{ Task : "contains"
    
    Team ||--o{ TeamMember : "has members"
    Team ||--o{ ProjectTeam : "assigned to"
    
    Task ||--o{ TaskAssignee : "assigned users"
    Task ||--o{ TaskDependency : "blocks/blocked by"
    Task ||--o{ Comment : "has comments"
    Task ||--o{ Attachment : "has files"
    Task ||--o{ TimeEntry : "logged time"
```

### Key Models
- **User**: System users (Admin/Member).
- **Project**: Hierarchical structure (can have sub-projects).
- **Team**: Groups of users assigned to projects.
- **Task**: Unit of work with status, priority, and dependencies.
- **Comment/Attachment**: Collaboration tools linked to tasks.

## �📦 Installation

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd v-project
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**
    Create a `.env` file in the root directory:
    ```env
    PORT=3000
    DATABASE_URL="postgresql://user:password@host:port/db?pgbouncer=true"
    DIRECT_URL="postgresql://user:password@host:port/db"
    JWT_SECRET="your_super_secret_key"
    ```

4.  **Database Setup**
    You have two options to set up the database:

    *Option A: Using Prisma (Recommended)*
    ```bash
    npx prisma generate
    npx prisma db push
    ```

    *Option B: Using SQL Scripts*
    Run the provided SQL scripts in your database client:
    1.  `database_scripts/database_setup.sql` (Creates tables)
    2.  `database_scripts/seed_data.sql` (Inserts sample data)

## 🏃‍♂️ Running the Application

- **Start the server**
    ```bash
    npm start
    # OR
    node src/server.js
    ```
    The server will start on `http://localhost:3000`.

- **Run Automated Tests**
    ```bash
    node test_api.js
    ```
    This script verifies the core flow: Register -> Login -> Create Project -> Create Task -> Analytics.

## 🔗 API Endpoints

### 🔐 Authentication

| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user | `{ "email": "user@example.com", "password": "password123", "name": "John Doe" }` |
| `POST` | `/api/auth/login` | Login & get Token | `{ "email": "user@example.com", "password": "password123" }` |

### 👤 Users

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/users/me` | Get current user profile | Yes |
| `GET` | `/api/users` | List all users (Admin only) | Yes (Admin) |

### 📁 Projects

| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/projects` | Create a new project | `{ "name": "Project X", "description": "...", "startDate": "YYYY-MM-DD", "endDate": "YYYY-MM-DD" }` |
| `GET` | `/api/projects` | List accessible projects | - |
| `POST` | `/api/projects/:id/teams` | Assign team to project | `{ "teamId": 1 }` |

### 👥 Teams

| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/teams` | Create a new team | `{ "name": "Dev Team", "description": "..." }` |
| `POST` | `/api/teams/:id/members` | Add user to team | `{ "userId": 2, "role": "MEMBER" }` |

### ✅ Tasks

| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/tasks` | Create a task | `{ "title": "Fix Bug", "projectId": 1, "priority": "HIGH", "description": "..." }` |
| `POST` | `/api/tasks/:id/dependencies` | Add blocker | `{ "blockerId": 2 }` |
| `POST` | `/api/tasks/:id/assignees` | Assign user | `{ "userId": 3 }` |
| `POST` | `/api/tasks/:id/attachments` | Upload file | `FormData: { file: <file> }` |

### 💬 Comments

| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/tasks/:taskId/comments` | Get task comments | - |
| `POST` | `/api/tasks/:taskId/comments` | Add a comment | `{ "content": "This is done.", "parentId": null }` |

### 📊 Analytics

| Method | Endpoint | Description | Response Example |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/analytics/project/:id` | Get project stats | `{ "totalTasks": 10, "tasksByStatus": [...], "totalHours": 5.5 }` |

## 📂 Project Structure

```
/src
  /config       # DB and Multer config
  /controllers  # Request logic
  /middlewares  # Auth, Validation, Error handling
  /routes       # API Route definitions
  /utils        # Helper functions
  app.js        # Express app setup
  server.js     # Entry point
/prisma
  schema.prisma # Database schema
```
