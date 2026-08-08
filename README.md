# Employee Management System

A responsive Employee Management System built with ReactJS that allows administrators to manage employees and assign tasks, while employees can view and manage their assigned tasks.

## Features

### Admin
- Admin login
- View all employees
- View employee task statistics
- Create and assign tasks to employees
- Set task title, description, date, category, and employee
- Track task status

### Employee
- Employee login
- View assigned tasks
- View task details
- Accept tasks
- Mark tasks as completed
- Mark tasks as failed
- View task statistics

### Task Management
Each task contains:
- Title
- Description
- Date
- Category
- Assigned employee
- Active status
- Completed status
- New task status
- Failed status

## 🛠️ Technologies Used

- ReactJS
- JavaScript
- Tailwind CSS
- HTML5
- CSS3
- Vite
- LocalStorage

## 📁 Project Structure

```text
Employee_Management_System/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Auth/
│   │   │   └── Login.jsx
│   │   │
│   │   ├── Dashboard/
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── EmployeeDashboard.jsx
│   │   │
│   │   ├── OtherItems/
│   │   │   ├── AllTask.jsx
│   │   │   ├── CreateTask.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── TaskList.jsx
│   │   │   └── TaskNum.jsx
│   │   │
│   │   └── TaskList/
│   │       ├── AcceptTask.jsx
│   │       ├── CompleteTask.jsx
│   │       ├── FailedTask.jsx
│   │       └── NewTask.jsx
│   │
│   ├── context/
│   │   └── AuthData.jsx
│   │
│   ├── utils/
│   │   └── LocalStorage.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
