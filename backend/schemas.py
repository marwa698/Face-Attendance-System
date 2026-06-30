from pydantic import BaseModel
from typing import Optional
from datetime import date, datetime

class EmployeeCreate(BaseModel):
    name: str
    email: Optional[str] = None
    department: Optional[str] = None

class EmployeeResponse(BaseModel):
    id: int
    name: str
    email: Optional[str]
    department: Optional[str]
    photo_path: Optional[str]

    class Config:
        from_attributes = True

class AttendanceResponse(BaseModel):
    id: int
    employee_name: str
    date: date
    check_in_time: Optional[str]
    check_out_time: Optional[str]
    confidence: Optional[float]
    status: str

    class Config:
        from_attributes = True

class RecognitionResult(BaseModel):
    name: str
    confidence: float
    timestamp: str
    already_recorded: bool = False