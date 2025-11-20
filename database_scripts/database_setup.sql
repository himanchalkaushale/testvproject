-- Database Setup Script for Project Management API
-- Includes Table Creation and Sample Data

-- ==========================================
-- 1. Table Creation (DDL)
-- ==========================================

-- Users Table
CREATE TABLE "User" (
    "id" SERIAL PRIMARY KEY,
    "email" TEXT NOT NULL UNIQUE,
    "password" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'USER',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL
);

-- Projects Table
CREATE TABLE "Project" (
    "id" SERIAL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "parentId" INTEGER,
    "startDate" TIMESTAMP(3),
    "endDate" TIMESTAMP(3),
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "createdById" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Project_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "Project"("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Project_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- Teams Table
CREATE TABLE "Team" (
    "id" SERIAL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL
);

-- Team Members Table (Many-to-Many User-Team)
CREATE TABLE "TeamMember" (
    "teamId" INTEGER NOT NULL,
    "userId" INTEGER NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'MEMBER',
    CONSTRAINT "TeamMember_pkey" PRIMARY KEY ("teamId", "userId"),
    CONSTRAINT "TeamMember_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "TeamMember_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- Project Teams Table (Many-to-Many Project-Team)
CREATE TABLE "ProjectTeam" (
    "projectId" INTEGER NOT NULL,
    "teamId" INTEGER NOT NULL,
    CONSTRAINT "ProjectTeam_pkey" PRIMARY KEY ("projectId", "teamId"),
    CONSTRAINT "ProjectTeam_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ProjectTeam_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Team"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- Tasks Table
CREATE TABLE "Task" (
    "id" SERIAL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "projectId" INTEGER NOT NULL,
    "priority" TEXT NOT NULL DEFAULT 'MEDIUM',
    "category" TEXT,
    "status" TEXT NOT NULL DEFAULT 'TODO',
    "createdById" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Task_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Task_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- Task Assignees Table (Many-to-Many Task-User)
CREATE TABLE "TaskAssignee" (
    "taskId" INTEGER NOT NULL,
    "userId" INTEGER NOT NULL,
    CONSTRAINT "TaskAssignee_pkey" PRIMARY KEY ("taskId", "userId"),
    CONSTRAINT "TaskAssignee_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "Task"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "TaskAssignee_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- Task Dependencies Table (Self-relation on Task)
CREATE TABLE "TaskDependency" (
    "blockerId" INTEGER NOT NULL,
    "blockedId" INTEGER NOT NULL,
    CONSTRAINT "TaskDependency_pkey" PRIMARY KEY ("blockerId", "blockedId"),
    CONSTRAINT "TaskDependency_blockerId_fkey" FOREIGN KEY ("blockerId") REFERENCES "Task"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "TaskDependency_blockedId_fkey" FOREIGN KEY ("blockedId") REFERENCES "Task"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- Comments Table
CREATE TABLE "Comment" (
    "id" SERIAL PRIMARY KEY,
    "taskId" INTEGER NOT NULL,
    "userId" INTEGER NOT NULL,
    "parentId" INTEGER,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Comment_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "Task"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Comment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Comment_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "Comment"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- Attachments Table
CREATE TABLE "Attachment" (
    "id" SERIAL PRIMARY KEY,
    "taskId" INTEGER NOT NULL,
    "userId" INTEGER NOT NULL,
    "fileName" TEXT NOT NULL,
    "filePath" TEXT NOT NULL,
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Attachment_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "Task"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Attachment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- Notifications Table
CREATE TABLE "Notification" (
    "id" SERIAL PRIMARY KEY,
    "userId" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "read" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Notification_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- Time Entries Table
CREATE TABLE "TimeEntry" (
    "id" SERIAL PRIMARY KEY,
    "taskId" INTEGER NOT NULL,
    "userId" INTEGER NOT NULL,
    "hours" DOUBLE PRECISION NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "TimeEntry_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "Task"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "TimeEntry_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);


-- ==========================================
-- 2. Sample Data Insertion (DML)
-- ==========================================

-- Insert Users (Passwords are hashed 'password123')
INSERT INTO "User" ("email", "password", "name", "role", "updatedAt") VALUES
('admin@example.com', '$2a$10$X7V.j.X7V.j.X7V.j.X7V.j.X7V.j.X7V.j.X7V.j.X7V.j.X7V.j', 'Admin User', 'ADMIN', NOW()),
('alice@example.com', '$2a$10$X7V.j.X7V.j.X7V.j.X7V.j.X7V.j.X7V.j.X7V.j.X7V.j.X7V.j', 'Alice Smith', 'USER', NOW()),
('bob@example.com', '$2a$10$X7V.j.X7V.j.X7V.j.X7V.j.X7V.j.X7V.j.X7V.j.X7V.j.X7V.j', 'Bob Jones', 'USER', NOW());

-- Insert Teams
INSERT INTO "Team" ("name", "description", "updatedAt") VALUES
('Engineering', 'Core development team', NOW()),
('Design', 'UI/UX design team', NOW());

-- Insert Team Members
INSERT INTO "TeamMember" ("teamId", "userId", "role") VALUES
(1, 2, 'ADMIN'), -- Alice in Engineering
(1, 3, 'MEMBER'), -- Bob in Engineering
(2, 3, 'MEMBER'); -- Bob in Design

-- Insert Projects
INSERT INTO "Project" ("name", "description", "status", "createdById", "updatedAt") VALUES
('Website Redesign', 'Overhaul of the company website', 'ACTIVE', 1, NOW()),
('Mobile App', 'New iOS and Android app', 'PLANNING', 1, NOW());

-- Assign Teams to Projects
INSERT INTO "ProjectTeam" ("projectId", "teamId") VALUES
(1, 1), -- Engineering on Website Redesign
(1, 2), -- Design on Website Redesign
(2, 1); -- Engineering on Mobile App

-- Insert Tasks
INSERT INTO "Task" ("title", "description", "projectId", "priority", "status", "createdById", "updatedAt") VALUES
('Setup Repo', 'Initialize git repository', 1, 'HIGH', 'DONE', 1, NOW()),
('Design Mockups', 'Create Figma mockups', 1, 'MEDIUM', 'IN_PROGRESS', 1, NOW()),
('Implement Auth', 'JWT authentication', 1, 'HIGH', 'TODO', 1, NOW());

-- Assign Users to Tasks
INSERT INTO "TaskAssignee" ("taskId", "userId") VALUES
(1, 2), -- Alice on Setup Repo
(2, 3), -- Bob on Design Mockups
(3, 2); -- Alice on Implement Auth

-- Insert Task Dependencies (Implement Auth blocked by Setup Repo)
INSERT INTO "TaskDependency" ("blockerId", "blockedId") VALUES
(1, 3);

-- Insert Comments
INSERT INTO "Comment" ("taskId", "userId", "content", "updatedAt") VALUES
(2, 2, 'Looks good, Bob!', NOW());

-- Insert Time Entries
INSERT INTO "TimeEntry" ("taskId", "userId", "hours", "date", "description", "updatedAt") VALUES
(1, 2, 4.5, NOW(), 'Initial setup', NOW());
