<div align="center">

# 👥 Employee Management System

### A responsive React app where admins assign tasks and employees accept, complete, and track them.

[Features](#-features) •
[Task lifecycle](#-task-lifecycle) •
[Quick start](#-quick-start) •
[Project structure](#-project-structure) •
[Roadmap](#-roadmap)

</div>

---

## ✨ Features

| Role | What they can do |
|---|---|
| 🛡️ **Admin** | Log in, view all employees, see each employee's task statistics, create and assign tasks, track task status |
| 👤 **Employee** | Log in, view assigned tasks and their details, accept new tasks, mark tasks as completed or failed, view personal task statistics |

<details>
<summary><b>🛡️ Admin features in detail</b></summary>

- Admin login
- View all employees
- View employee task statistics
- Create and assign tasks to employees
- Set the task title, description, date, category, and assigned employee
- Track task status across the team

</details>

<details>
<summary><b>👤 Employee features in detail</b></summary>

- Employee login
- View assigned tasks
- View task details
- Accept tasks
- Mark tasks as completed
- Mark tasks as failed
- View task statistics (new, active, completed, failed)

</details>

<details>
<summary><b>📋 What does a task contain?</b></summary>

| Field | Description |
|---|---|
| Title | Short name of the task |
| Description | What needs to be done |
| Date | Due or assigned date |
| Category | Type of work |
| Assigned employee | Who is responsible |
| Status flags | `newTask`, `active`, `completed`, `failed` |

</details>

---

## 🔄 Task lifecycle

```mermaid
flowchart LR
    A[Admin creates task] --> B[New task]
    B -->|Employee accepts| C[Active]
    C -->|Done| D[Completed]
    C -->|Could not finish| E[Failed]
```

The admin dashboard and each employee's dashboard show counts for every state, so progress is visible at a glance.

---

## 🛠️ Tech stack

| Layer | Tools |
|---|---|
| UI | ReactJS, JavaScript |
| Styling | Tailwind CSS, HTML5, CSS3 |
| Build tool | Vite |
| State sharing | React Context (`AuthData`) |
| Data storage | Browser `localStorage` |
| Linting | ESLint |

---

## 🚀 Quick start

### Prerequisites

- [ ] [Node.js](https://nodejs.org) 18 or newer
- [ ] npm (comes with Node.js)
- [ ] Git

### Run it locally

```bash
git clone https://github.com/RayyanAsif/Employee_Management_System.git
cd Employee_Management_System

npm install
npm run dev
```

Vite prints a local address, usually `http://localhost:5173`. Open it in your browser.

<details>
<summary><b>📦 Other useful commands</b></summary>

These are the standard scripts for a Vite + React project. Check the `scripts` section of `package.json` to confirm they exist in this repo.

```bash
npm run build     # create a production build in dist/
npm run preview   # preview the production build locally
npm run lint      # run ESLint
```

</details>

<details>
<summary><b>🔑 Logging in</b></summary>

The app seeds its admin and employee accounts into `localStorage` through `src/utils/LocalStorage.jsx`. Open that file to see the email and password for each account, then use them on the login screen.

> 💡 Tip: add the demo credentials to this section once you decide which ones to share publicly.

</details>

---

## 💾 How data is stored

There is no backend. All data (employees, tasks, login state) lives in the browser's **`localStorage`**.

- Data **persists** when you refresh the page.
- Data is **per browser**: another browser or device starts fresh.
- Clearing site data resets the app.

<details>
<summary><b>🧹 How to reset the app's data</b></summary>

Open your browser DevTools, go to **Application** (Chrome/Edge) or **Storage** (Firefox), choose **Local Storage**, select the site, and click **Clear all**. Then refresh the page.

</details>

---

## 📁 Project structure

<details>
<summary><b>Click to expand the folder tree</b></summary>

```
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
├── vite.config.js
└── README.md
```

</details>

<details>
<summary><b>🧩 What each part does</b></summary>

| Folder / file | Purpose |
|---|---|
| `components/Auth/Login.jsx` | Login form for admins and employees |
| `components/Dashboard/` | The admin and employee dashboards |
| `components/OtherItems/` | Shared pieces: header, task creation form, task counters, task lists |
| `components/TaskList/` | Cards for each task state: new, accepted, completed, failed |
| `context/AuthData.jsx` | Shares the logged-in user and employee data across components |
| `utils/LocalStorage.jsx` | Seeds and reads data from `localStorage` |

</details>

---

## 🗺️ Roadmap

- [x] Admin and employee login
- [x] Create and assign tasks
- [x] Accept, complete, and fail tasks
- [x] Task statistics for admin and employees
- [ ] Real backend and database (Node.js or Firebase) instead of `localStorage`
- [ ] Hashed passwords and real authentication
- [ ] Edit and delete tasks
- [ ] Filter and search tasks by category, date, or status
- [ ] Add or remove employees from the admin dashboard
- [ ] Deploy to Vercel or Netlify

---

## 🤝 Contributing

Issues and pull requests are welcome. Fork the repo, create a branch, make your changes, and open a pull request.

---

<div align="center">

Built with ❤️ using React, Vite, and Tailwind CSS.

</div>
