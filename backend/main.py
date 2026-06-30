from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.database import create_tables
from backend.routes import employees, attendance, reports

app = FastAPI(title="Face Attendance System", version="1.0.0")

# CORS علشان React تقدر تكلم الـ API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# إنشاء الـ tables لو مش موجودة
create_tables()

# تسجيل الـ routes
app.include_router(employees.router, prefix="/employees", tags=["Employees"])
app.include_router(attendance.router, prefix="/attendance", tags=["Attendance"])
app.include_router(reports.router, prefix="/reports", tags=["Reports"])

@app.get("/")
def root():
    return {"message": "✅ Face Attendance System API is running!"}

@app.get("/health")
def health():
    return {"status": "ok"}