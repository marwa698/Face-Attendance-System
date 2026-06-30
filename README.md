#  Face Recognition Attendance System

A smart attendance system that uses **real-time face recognition** to automatically record employee check-ins — no cards, no fingerprints, just your face.

![Python](https://img.shields.io/badge/Python-3.10-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.111-green)
![React](https://img.shields.io/badge/React-18-61dafb)
![OpenCV](https://img.shields.io/badge/OpenCV-4.9-red)

---

##  Features

-  **Real-time Face Detection** — Live webcam feed with bounding boxes and confidence scores
-  **Employee Management** — Add/delete employees with photo upload
-  **Auto Attendance Recording** — Detects and logs check-in time automatically
-  **Dashboard** — Daily stats: present, absent, attendance rate
-  **Reports** — Full attendance history + Excel export
-  **Duplicate Prevention** — One record per employee per day

---

##  Tech Stack

| Layer | Technology |
|-------|-----------|
| Face Detection | OpenCV + Haar Cascade |
| Face Recognition | face_recognition (dlib) |
| Backend API | FastAPI + Uvicorn |
| Database | SQLite + SQLAlchemy |
| Frontend | React + Vite |
| Reports | Pandas + OpenPyXL |

---

##  Project Structure
face-attendance-system/
├── backend/
│   ├── main.py                    ← FastAPI app
│   ├── face_recognition_engine.py ← Core ML logic
│   ├── database.py                ← SQLite models
│   ├── schemas.py                 ← Pydantic schemas
│   ├── routes/
│   │   ├── employees.py
│   │   ├── attendance.py
│   │   └── reports.py
│   └── known_faces/               ← Employee photos
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── Camera.jsx
│       │   ├── Dashboard.jsx
│       │   ├── AddEmployee.jsx
│       │   └── Reports.jsx
│       └── App.jsx
├── requirements.txt
└── README.md
---

##  Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/marwa698/face-attendance-system.git
cd face-attendance-system
```

### 2. Backend Setup
```bash
python -m venv venv
.\venv\Scripts\activate        # Windows
pip install -r requirements.txt
uvicorn backend.main:app --reload
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 4. Open the app
- Frontend: http://localhost:5173
- API Docs: http://127.0.0.1:8000/docs

---

##  How to Use

1. **Add Employee** → Go to Employees tab → Upload a clear face photo
2. **Start Camera** → Go to Camera tab → Click "Capture & Recognize"
3. **View Attendance** → Dashboard shows today's stats in real-time
4. **Export Report** → Reports tab → Click "Export to Excel"

---

##  Screenshots

> Dashboard with real-time attendance stats and employee recognition results.

---

##  Author

**Marwa Yosry** — ML Engineer & Full-Stack Developer  
[![GitHub](https://img.shields.io/badge/GitHub-marwa698-black)](https://github.com/marwa698)
