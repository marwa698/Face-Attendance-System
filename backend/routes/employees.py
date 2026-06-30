from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session
from backend.database import get_db, Employee
from backend.schemas import EmployeeCreate, EmployeeResponse
from backend.face_recognition_engine import FaceRecognitionEngine
import shutil, os

router = APIRouter()
engine = FaceRecognitionEngine()

@router.get("/", response_model=list[EmployeeResponse])
def get_all_employees(db: Session = Depends(get_db)):
    return db.query(Employee).all()

@router.post("/add")
async def add_employee(
    name: str = Form(...),
    email: str = Form(None),
    department: str = Form(None),
    photo: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    # تحقق إن الموظف مش موجود
    existing = db.query(Employee).filter(Employee.name == name).first()
    if existing:
        raise HTTPException(status_code=400, detail="Employee already exists")

    # احفظ الصورة
    os.makedirs("backend/known_faces", exist_ok=True)
    photo_path = f"backend/known_faces/{name}.jpg"
    with open(photo_path, "wb") as f:
        shutil.copyfileobj(photo.file, f)

    # تحقق إن في وجه في الصورة
    success, message = engine.add_employee_encoding(photo_path, name)
    if not success:
        os.remove(photo_path)
        raise HTTPException(status_code=400, detail=message)

    # احفظ في الـ database
    employee = Employee(name=name, email=email, department=department, photo_path=photo_path)
    db.add(employee)
    db.commit()
    db.refresh(employee)

    return {"message": f"✅ Employee {name} added successfully", "id": employee.id}

@router.delete("/{employee_id}")
def delete_employee(employee_id: int, db: Session = Depends(get_db)):
    employee = db.query(Employee).filter(Employee.id == employee_id).first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")

    # امسح الصورة
    if employee.photo_path and os.path.exists(employee.photo_path):
        os.remove(employee.photo_path)

    db.delete(employee)
    db.commit()
    engine.load_known_faces()  # reload
    return {"message": f"Employee {employee.name} deleted"}