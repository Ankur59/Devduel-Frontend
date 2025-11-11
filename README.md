# DevDuel

A platform where users can solve coding problems, write and run code in an in-browser editor, and track their streaks and problem solving consistency similar to LeetCode.

### 🔗 Live Demo

https://devduel.online

---

## ✨ Features

- Interactive code editor with syntax highlighting
- Real code execution using **Judge0 API**
- Automatic evaluation against public & private test cases
- Streak tracking and activity heatmap visualization
- Profile analytics for solved problems & progress
- Topic-based & difficulty-based problem filtering
- Submission history with status and timestamps
- Admin panel to add new coding problems
- JWT authentication with secure user sessions

---

## 🛠 Tech Stack

| Layer          | Technologies                                              |
| -------------- | --------------------------------------------------------- |
| Frontend       | React, TailwindCSS, React Router                          |
| Backend        | Node.js, Express, MongoDB, JWT Auth                       |
| Code Execution | Judge0 API                                                |
| Deployment     | **Frontend:** Vercel • **Backend:** AWS (EC2 / Beanstalk) |
| Database       | MongoDB Atlas                                             |

---

## 🧭 System Architecture

       ┌────────────────────┐
       │   React Frontend   │
       │   (Hosted Vercel)  │
       └─────────▲──────────┘
                 │
                 │  REST API
                 │
       ┌─────────▼──────────┐
       │ Node.js / Express  │
       │     (AWS EC2)      │
       └─────────▲──────────┘
                 │
                 │  Execute Code
                 │
       ┌─────────▼──────────┐
       │     Judge0 API     │
       └─────────▲──────────┘
                 │
                 │  Store & Retrieve
                 │
       ┌─────────▼──────────┐
       │   MongoDB Atlas    │
       └────────────────────┘

---

## 🚀 Running the Frontend Locally

```bash
git clone https://github.com/Ankur59/CodeArena-Frontend.git
cd CodeArena-Frontend
npm install
npm start




```

## 📸 Screenshots

### Dashboard
![Dashboard](./public/screenshots/Dashboard.png)

### Problem Solving Screen
![Editor](./public/screenshots/SolvingScreen.png)

### Profile / Streak View
![Profile](./public/screenshots/Profile.png)

### Profile / Streak View
![Submission](./public/screenshots/Aftersubmission.png)

## 🗺️ Future Plans

- Add leaderboard with fair ranking logic
- Add edit & delete functionality in the admin problem panel
- Support custom input mode in code editor
- Add discussion threads / solution explanations for each problem
- Extend support for more programming languages
- Build a notification system for streak reminders


## 📬 Contact

I'm open to **full-time roles, internships, freelance work, and collaborative projects.**  
If you're building something interesting — let's talk.

**Email:** [ankurkumarx1588@gmail.com](mailto:ankurkumarx1588@gmail.com)  
**X (Twitter):** https://x.com/AnkurKumar74159  
**Phone:** +91 7002151588
