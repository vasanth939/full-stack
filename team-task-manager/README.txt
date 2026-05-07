TeamSync - Full Stack Task Manager
==================================

Overview
--------
TeamSync is a full-stack web application designed to help users create projects, assign tasks, and track progress within a team. It features secure authentication, role-based access control (Admin vs Member), and a dynamic, beautifully designed glassmorphism dashboard.

Features
--------
* Authentication (Signup / Login) using JWT and bcrypt.
* Role-based access control:
  - Admins can create new projects and manage tasks.
  - Members can view projects and manage their assigned tasks.
* Task creation, assignment, and status tracking (To Do, In Progress, Done).
* Dashboard with statistics (Total Tasks, Completed Tasks, Overdue Tasks).
* Beautiful "Glassmorphism" UI design built purely with CSS.

Technology Stack
----------------
* Frontend: React.js (Vite), React Router, Axios, Lucide React (Icons), Vanilla CSS
* Backend: Node.js, Express.js
* Database: SQLite using Sequelize ORM
* Authentication: JSON Web Tokens (JWT)

How to Run the Application
--------------------------
To run this application, you need to start both the Backend and Frontend servers separately. Open two different terminal windows to do this.

1. START THE BACKEND API
------------------------
Open your first terminal and run the following commands:

cd "team-task-manager\backend"
npm install
npm run dev

The backend server will start on http://localhost:5000.

2. START THE FRONTEND WEBSITE
-----------------------------
Open a SECOND terminal window and run the following commands:

cd "team-task-manager\frontend"
npm install
npm run dev

The frontend server will start and provide a link (usually http://localhost:5173). 
Hold "Ctrl" and click that link in the terminal to view your website!

Default Roles Note
------------------
When signing up, you can select your role from the dropdown menu to test both "Admin" and "Member" capabilities.
