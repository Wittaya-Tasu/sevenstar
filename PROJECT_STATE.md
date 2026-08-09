# PROJECT STATE

Version: Structured v1.0
Status: Functional MVP / Architecture refactor

## ทำได้แล้ว
- รับวัน เดือน ปี พ.ศ. และเวลาเกิด
- คำนวณ/เลือกวันทางโหราศาสตร์
- คำนวณ/เลือกปีนักษัตร
- อายุเต็มและอายุย่าง
- Main Chart 7 คอลัมน์ × 11 แถว
- R2/R4/R6, R7, R8, R9, R10/R11
- กำลังดาว 3–21
- กำลังตัวเอง / คู่มิตร / คู่ศัตรู / คู่ธาตุ
- ทักษาเดิม / ทักษาจร
- เลือกโหมดแสดงทักษา
- สัญลักษณ์ทักษาบนผัง
- Highlight แบบ interactive
- Export PNG
- ตรวจสอบการเชื่อม Google Sheets

## สถาปัตยกรรม Structured v1.0
- ข้อมูลแยกไว้ใน `data/`
- Logic แยกไว้ใน `src/`
- CSS แยกจาก HTML
- Knowledge Base อยู่ใน `docs/knowledge/`
- มี `AGENTS.md` สำหรับ AI Agent

## ยังไม่เสร็จ / ขั้นถัดไป
- กำหนด Schema Google Sheets แล้วใช้ remote data เป็นฐานข้อมูลจริง
- ฐานคำแปลความหมายภพ
- ฐานคำแปลดาว
- ฐานคำแปลความสัมพันธ์
- Interpretation Panel
- ปรับ Responsive UI เพิ่มเติม
- Test cases ครอบคลุมกฎทั้งหมด
