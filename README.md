# Flask-React Task & Comment Manager

A full-stack application built for the project assessment. This application allows users to manage tasks and post/edit/delete comments associated with each task.

## 🚀 Features
- **Task Management:** Create and delete tasks.
- **Comment CRUD:** Full Create, Read, Update, and Delete functionality for comments on each task.
- **Data Persistence:** Uses SQLite with SQLAlchemy for relational data management.
- **Responsive UI:** Built with React and custom CSS for a clean user experience.

## 🛠️ Tech Stack
- **Backend:** Flask, Flask-SQLAlchemy, Flask-CORS
- **Frontend:** React (Hooks, Functional Components), Axios
- **Database:** SQLite

---

## 📋 Prerequisites
- Python 3.8+
- Node.js (v14 or higher)
- npm (v6 or higher)

---

## 🔧 Installation & Setup

### 1. Backend Setup
Navigate to the backend directory and set up the virtual environment:
```powershell
cd backend
python -m venv venv
# Windows
.\venv\Scripts\activate
# Mac/Linux
source venv/bin/activate

pip install -r requirements.txt
python app.py