# 📝 Task Tracker Application

A full-stack **Task Tracker Web Application** built using **Node.js, Express, and MySQL** with a clean and modern frontend.

---

## 🚀 Features

* ✅ Add new tasks
* 📋 View all tasks
* ✔ Mark tasks as completed
* ❌ Delete tasks
* 🎨 Modern and responsive UI
* 🔗 REST API with Express
* 🗄 MySQL database integration

---

## 🛠 Tech Stack

### 🔹 Frontend

* HTML
* CSS
* JavaScript

### 🔹 Backend

* Node.js
* Express.js

### 🔹 Database

* MySQL

---

## 📁 Project Structure

```
task-tracker/
│
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── routes/
│   │   └── tasks.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── .gitignore
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```
git clone https://github.com/YOUR_USERNAME/Task-Tracker.git
cd Task-Tracker
```

---

### 2️⃣ Setup Backend

```
cd backend
npm install
```

---

### 3️⃣ Configure Environment Variables

Create a `.env` file inside the `backend` folder:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=taskdb
PORT=5000
```

---

### 4️⃣ Setup MySQL Database

Run the following SQL:

```sql
CREATE DATABASE taskdb;

USE taskdb;

CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    status VARCHAR(50) DEFAULT 'pending'
);
```

---

### 5️⃣ Run the Server

```
node server.js
```

Server runs on:

```
http://localhost:5000
```

---

### 6️⃣ Run Frontend

Open:

```
frontend/index.html
```

---

## 🔌 API Endpoints

| Method | Endpoint   | Description        |
| ------ | ---------- | ------------------ |
| GET    | /tasks     | Get all tasks      |
| POST   | /tasks     | Add new task       |
| PUT    | /tasks/:id | Update task status |
| DELETE | /tasks/:id | Delete task        |

---

## 📸 UI Preview

* Clean and modern interface
* Gradient background
* Task status indicators

---

## ⚠️ Important Notes

* ❌ Do not upload `.env` file to GitHub
* ❌ Do not upload `node_modules`
* ✅ Run `npm install` after cloning

---

## 🚀 Future Improvements

* 🔐 User authentication (Login/Register)
* 📊 Task filtering & search
* 🌙 Dark mode
* ☁️ Deployment (AWS / Render)

---

## 🤝 Contributing

Feel free to fork this repository and contribute!

---

## 📄 License

This project is open-source and free to use.

---

## 👨‍💻 Author

**Murari**

---

⭐ If you like this project, don’t forget to star the repository!
