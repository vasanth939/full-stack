# TeamSync - Full Stack Task Manager

## Overview
TeamSync is a full-stack web application designed to help users create projects, assign tasks, and track progress within a team. It features secure authentication, role-based access control (Admin vs Member), and a dynamic, beautifully designed glassmorphism dashboard.

## Features
* Authentication (Signup / Login) using JWT and bcrypt.
* Role-based access control:
  - Admins can create new projects and manage tasks.
  - Members can view projects and manage their assigned tasks.
* Task creation, assignment, and status tracking (To Do, In Progress, Done).
* Dashboard with statistics (Total Tasks, Completed Tasks, Overdue Tasks).
* Beautiful "Glassmorphism" UI design built purely with CSS.

## Technology Stack
* Frontend: React.js (Vite), React Router, Axios, Lucide React (Icons), Vanilla CSS
* Backend: Node.js, Express.js
* Database: SQLite using Sequelize ORM
* Authentication: JSON Web Tokens (JWT)

## How to Run Locally

1. **Install Dependencies**
   From the root folder, run:
   ```bash
   npm install
   ```
   *(This will automatically install both frontend and backend dependencies)*

2. **Start Backend**
   In one terminal, go to the backend and run:
   ```bash
   cd backend
   npm run dev
   ```

3. **Start Frontend**
   In a second terminal, go to the frontend and run:
   ```bash
   cd frontend
   npm run dev
   ```

## Deployment
This app is configured to be deployed as a single service on Railway. 
When pushed to Railway, it automatically builds the React frontend and the Node.js backend serves it using Express static routes.

**Live URL**: [Insert Live URL Here]
**Demo Video**: [Insert Demo Video Link Here]
