from fastapi import APIRouter, Depends, UploadFile, File
from sqlalchemy.orm import Session
from backend.database import get_db, AttendanceRecord
from backend.schemas import AttendanceResponse
from backend.face_recognition_engine import FaceRecognitionEngine
from datetime import datetime, date
import cv2, numpy as np

router = APIRouter()
engine = FaceRecognitionEngine()

@router.get("/today", response_model=list[AttendanceResponse])
def get_today_attendance(db: Session = Depends(get_db)):
    today = date.today()
    return db.query(AttendanceRecord).filter(AttendanceRecord.date == today).all()

@router.post("/recognize")
async def recognize_face(photo: UploadFile = File(...), db: Session = Depends(get_db)):
    # اقرأ الصورة
    contents = await photo.read()
    nparr = np.frombuffer(contents, np.uint8)
    frame = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

    if frame is None:
        return {"error": "Invalid image"}

    _, results = engine.recognize_frame(frame)

    recorded = []
    for person in results:
        name = person["name"]
        today = date.today()

        # تحقق مش مسجل قبل كده النهارده
        existing = db.query(AttendanceRecord).filter(
            AttendanceRecord.employee_name == name,
            AttendanceRecord.date == today
        ).first()

        if not existing:
            record = AttendanceRecord(
                employee_name=name,
                date=today,
                check_in_time=person["timestamp"],
                confidence=person["confidence"],
                status="Present"
            )
            db.add(record)
            db.commit()
            recorded.append({"name": name, "status": "recorded", "time": person["timestamp"]})
        else:
            recorded.append({"name": name, "status": "already_recorded", "time": existing.check_in_time})

    return {"results": recorded}

@router.get("/history")
def get_attendance_history(db: Session = Depends(get_db)):
    records = db.query(AttendanceRecord).order_by(AttendanceRecord.date.desc()).all()
    return records