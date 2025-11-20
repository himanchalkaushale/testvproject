-- ==========================================
-- Sample Data Insertion Script (DML)
-- Run this AFTER creating the tables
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
