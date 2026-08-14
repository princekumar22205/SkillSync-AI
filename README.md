# 🚀 SkillSync AI

> An AI-powered interview preparation platform that analyzes resumes against job descriptions, generates personalized interview questions, and provides AI-driven feedback to help users crack technical interviews.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb)
![Gemini AI](https://img.shields.io/badge/Google-Gemini%20AI-orange?logo=google)

---

## 📖 Overview

SkillSync AI is a full-stack AI-powered interview preparation platform that helps job seekers prepare smarter by leveraging Generative AI.

The platform allows users to upload their resume, provide a job description, and receive:

Demo :  http://docker-aws-alb-518954865.ap-south-1.elb.amazonaws.com/login

- 🎯 Resume Match Score
- 🤖 AI-generated Interview Questions
- 💡 Personalized Feedback
- 📈 Performance Analysis
- 📄 Resume Management

---

## ✨ Features

### 🔐 Authentication

- JWT Authentication
- Secure Login & Registration
- Protected Routes
- Password Hashing using bcrypt

### 📄 Resume Management

- Upload Resume (PDF)
- Cloudinary Integration
- Resume Storage
- Resume History

### 🤖 AI Interview

- AI-generated Technical Questions
- Behavioral Questions
- HR Questions
- Company-specific Questions
- Difficulty Levels

### 📊 Resume Analysis

- ATS Match Score
- Skill Gap Analysis
- Missing Keywords Detection
- Resume Improvement Suggestions

### 📈 Dashboard

- Previous Interviews
- Interview History
- Match Scores
- User Statistics
- AI Feedback Reports

### ☁️ Deployment

- Dockerized Backend
- Render Deployment
- Vercel Frontend

---

# 🛠 Tech Stack

## Frontend

- React.js
- Tailwind CSS
- Axios
- React Router
- Framer Motion

## Backend

- Node.js
- Express.js
- JWT Authentication
- Multer
- Cloudinary

## Database

- MongoDB
- Mongoose

## AI

- Google Gemini API

## DevOps

- Docker
- GitHub
- Render
- Vercel

---

# 📂 Project Structure

```
SkillSync-AI
│
├── client/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── assets/
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── utils/
│
├── README.md
└── docker-compose.yml
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/SkillSync-AI.git
```

```
cd SkillSync-AI
```

---

## Install Dependencies

### Frontend

```bash
cd client
npm install
```

### Backend

```bash
cd server
npm install
```

---

## Environment Variables

Create a `.env` file inside the server directory.

```env
PORT=3000

MONGODB_URI=

JWT_SECRET=

GEMINI_API_KEY=
```

---

## Run Project

### Backend

```bash
node server.js
```

### Frontend

```bash
npm run dev
```

---

# 📸 Screenshots

| Home | Dashboard |
|------|-----------|
| Add Screenshot | Add Screenshot |

| Interview | Result |
|------------|--------|
| Add Screenshot | Add Screenshot |

---

# 🔥 Future Improvements

- Voice-based AI Interview
- Video Interview Analysis
- AI Resume Builder
- Coding Interview Simulator
- Company-wise Interview Preparation
- Leaderboard
- Mock HR Interview

---

# 👨‍💻 Author

**Prince Kumar**

- LinkedIn: www.linkedin.com/in/prince-kumar-b1aa21298/
- GitHub: https://github.com/princekumar22205
- Portfolio: https://portfolio-n027.onrender.com/
---

# ⭐ Support

If you like this project,

⭐ Star the repository

🍴 Fork the repository

🐛 Report issues

📢 Share with others

---

## 📄 License

This project is licensed under the MIT License.
