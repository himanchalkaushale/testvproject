# Recommended Commit History

Here is a suggested list of commits to organize your project history logically. You can use these messages to commit your changes in stages.

## 1. Initial Setup
**Subject:** `feat: Initial project setup and dependencies`
**Body:**
- Initialize Node.js project
- Install Express, Prisma, and other dependencies
- Setup basic server structure (app.js, server.js)
- Configure environment variables

## 2. Database Schema
**Subject:** `feat: Define database schema with Prisma`
**Body:**
- Create Prisma schema with User, Project, Team, Task models
- Define relationships (One-to-Many, Many-to-Many)
- Configure connection to Supabase PostgreSQL

## 3. Core Middleware
**Subject:** `feat: Implement core middleware`
**Body:**
- Add JWT authentication middleware
- Add Role-Based Access Control (RBAC)
- Implement centralized error handling
- Setup file upload configuration (Multer)

## 4. Authentication Module
**Subject:** `feat: Implement Authentication module`
**Body:**
- Add User registration endpoint
- Add Login endpoint with JWT generation
- Implement password hashing with bcrypt

## 5. User Module
**Subject:** `feat: Implement User management`
**Body:**
- Add endpoint to get current user profile
- Add admin endpoint to list all users

## 6. Team Module
**Subject:** `feat: Implement Team management`
**Body:**
- Add endpoints to create teams
- Add functionality to add members to teams

## 7. Project Module
**Subject:** `feat: Implement Project management`
**Body:**
- Add project creation and listing
- Implement hierarchical projects (sub-projects)
- Add logic to assign teams to projects

## 8. Task Module
**Subject:** `feat: Implement Task management`
**Body:**
- Add task creation with priorities and status
- Implement task dependencies (blockers)
- Add task assignment logic

## 9. Collaboration Features
**Subject:** `feat: Add Comments and Attachments`
**Body:**
- Implement threaded comments for tasks
- Add file attachment upload for tasks

## 10. Analytics Module
**Subject:** `feat: Implement Project Analytics`
**Body:**
- Add endpoint for project statistics
- Calculate total tasks, status distribution, and hours

## 11. Testing
**Subject:** `test: Add automated API test script`
**Body:**
- Create test_api.js for end-to-end verification
- Verify Auth, Project, and Task flows

## 12. Documentation
**Subject:** `docs: Add database scripts and README`
**Body:**
- Add SQL scripts for table creation and seeding
- Create comprehensive README with API documentation
- Organize scripts into database_scripts folder
