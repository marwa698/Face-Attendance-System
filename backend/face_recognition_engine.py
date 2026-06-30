import face_recognition
import cv2
import numpy as np
import os
from datetime import datetime

class FaceRecognitionEngine:
    def __init__(self, known_faces_dir="backend/known_faces"):
        self.known_faces_dir = known_faces_dir
        self.known_encodings = []
        self.known_names = []
        os.makedirs(known_faces_dir, exist_ok=True)
        self.load_known_faces()

    def load_known_faces(self):
        """تحميل صور الموظفين وعمل encodings"""
        self.known_encodings = []
        self.known_names = []

        if not os.path.exists(self.known_faces_dir):
            return

        for filename in os.listdir(self.known_faces_dir):
            if filename.endswith((".jpg", ".jpeg", ".png")):
                name = os.path.splitext(filename)[0]  # marwa.jpg → marwa
                img_path = os.path.join(self.known_faces_dir, filename)
                image = face_recognition.load_image_file(img_path)
                encodings = face_recognition.face_encodings(image)

                if encodings:
                    self.known_encodings.append(encodings[0])
                    self.known_names.append(name)
                    print(f"✅ Loaded: {name}")
                else:
                    print(f"⚠️ No face found in: {filename}")

    def recognize_frame(self, frame):
        """
        تاخد frame من الكاميرا وترجع:
        - الـ frame مع مربعات حوالين الوجوه
        - list بالناس المتعرف عليهم
        """
        results = []

        # تصغير الصورة لسرعة أكتر
        small_frame = cv2.resize(frame, (0, 0), fx=0.25, fy=0.25)
        rgb_small = cv2.cvtColor(small_frame, cv2.COLOR_BGR2RGB)

        # اكتشاف الوجوه
        face_locations = face_recognition.face_locations(rgb_small)
        face_encodings = face_recognition.face_encodings(rgb_small, face_locations)

        for face_encoding, face_location in zip(face_encodings, face_locations):
            name = "Unknown"
            confidence = 0.0

            if self.known_encodings:
                distances = face_recognition.face_distance(
                    self.known_encodings, face_encoding
                )
                best_idx = np.argmin(distances)
                best_distance = distances[best_idx]

                if best_distance < 0.65:  # threshold
                    name = self.known_names[best_idx]
                    confidence = round((1 - best_distance) * 100, 1)

            # رسم المربع على الصورة
            top, right, bottom, left = [v * 4 for v in face_location]
            color = (0, 255, 0) if name != "Unknown" else (0, 0, 255)
            cv2.rectangle(frame, (left, top), (right, bottom), color, 2)
            label = f"{name} ({confidence}%)" if name != "Unknown" else "Unknown"
            cv2.putText(
                frame, label, (left, top - 10),
                cv2.FONT_HERSHEY_SIMPLEX, 0.6, color, 2
            )

            if name != "Unknown":
                results.append({
                    "name": name,
                    "confidence": confidence,
                    "timestamp": datetime.now().strftime("%H:%M:%S")
                })

        return frame, results

    def add_employee_encoding(self, image_path, employee_name):
        """إضافة موظف جديد من صورة"""
        image = face_recognition.load_image_file(image_path)
        encodings = face_recognition.face_encodings(image)

        if not encodings:
            return False, "No face detected in image"

        self.known_encodings.append(encodings[0])
        self.known_names.append(employee_name)
        return True, f"Employee {employee_name} added successfully"