# PROJECT STATE

Version: Structured v1.1
Status: Functional MVP / Modular architecture / Manual Override + Good-Bad Table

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
- Manual Override เลขฐาน วัน/เดือน/ปี หลังคำนวณ
- Override เลขวันคำนวณทักษาใหม่ โดยอายุยังยึดวันเกิดจริง
- ตารางดี-เสีย เรียงดาว 1–7
- ตารางดี-เสียดึงภพ 3 ตำแหน่งจาก R1/R2, R3/R4, R5/R6
- ผลรวม/ความสัมพันธ์ในตารางดี-เสียยึดคอลัมน์ R6 แล้วดึง R8/R10/R11
- ไฮไลท์เลขดาวสีแดงจากภพเสียและกาลี
- ตารางดี-เสียเลือกกาลีจากทักษาเดิมหรือทักษาจรได้

## สถาปัตยกรรม Structured v1.1
- ข้อมูลแยกไว้ใน `data/`
- กฎตารางดี-เสียอยู่ใน `data/good-bad-rules.json`
- Logic แยกไว้ใน `src/`
- CSS แยกจาก HTML
- Knowledge Base อยู่ใน `docs/knowledge/`
- KB-006 เก็บกฎ Manual Override + ตารางดี-เสีย
- มี `AGENTS.md` สำหรับ AI Agent

## ยังไม่เสร็จ / ขั้นถัดไป
- กำหนด Schema Google Sheets แล้วใช้ remote data เป็นฐานข้อมูลจริง
- ฐานคำแปลความหมายภพ
- ฐานคำแปลดาว
- ฐานคำแปลความสัมพันธ์
- Interpretation Panel
- ปรับ Responsive UI เพิ่มเติม
- เพิ่ม automated browser/UI test

## structured-v1.2 update
- Good/Bad table ใช้สีแดงแบบรายตำแหน่งสำหรับ 4 ภพเสีย
- กาลีเป็นข้อยกเว้น: ทำดาวนั้นแดงครบทั้ง 3 occurrence และแสดง ▲ ทุกช่อง
- Result row แสดงเลขผลรวมล้วน แล้วตามด้วย R10/R11
- Right-side summary แสดงดาวของ หินะ, อริ, มรณะ, พยายะ และกาลีตามโหมดเดิม/จร
