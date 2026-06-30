from fastapi import APIRouter, Depends
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from backend.database import get_db, AttendanceRecord, Employee
from datetime import date, timedelta
import pandas as pd, os

router = APIRouter()

@router.get("/summary")
def get_summary(db: Session = Depends(get_db)):
    today = date.today()
    total_employees = db.query(Employee).count()
    present_today = db.query(AttendanceRecord).filter(
        AttendanceRecord.date == today,
        AttendanceRecord.status == "Present"
    ).count()

    return {
        "date": str(today),
        "total_employees": total_employees,
        "present": present_today,
        "absent": total_employees - present_today,
        "attendance_rate": round((present_today / total_employees * 100), 1) if total_employees > 0 else 0
    }

@router.get("/export")
def export_to_excel(db: Session = Depends(get_db)):
    records = db.query(AttendanceRecord).all()
    data = [{
        "Name": r.employee_name,
        "Date": str(r.date),
        "Check In": r.check_in_time,
        "Check Out": r.check_out_time,
        "Status": r.status,
        "Confidence": r.confidence
    } for r in records]

    df = pd.DataFrame(data)
    os.makedirs("reports", exist_ok=True)
    path = "reports/attendance_report.xlsx"
    df.to_excel(path, index=False)
    return FileResponse(path, filename="attendance_report.xlsx")