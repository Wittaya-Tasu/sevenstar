# CHANGELOG

## Structured v1.1
- เพิ่ม Manual Override เลขฐาน วัน / เดือน / ปี หลังคำนวณ
- Manual Override เป็นค่าชั่วคราวและล้างเมื่อ Reset/Refresh หรือคำนวณฐานใหม่
- เมื่อ Override เลขวัน ระบบคำนวณทักษาเดิม/จรใหม่ แต่ยังใช้อายุจากวันเกิดจริง
- เพิ่ม “ตารางดี-เสีย” ใต้ Main Chart เรียงดาว 1–7
- แต่ละดาวรวบรวมภพและเลข 3 ตำแหน่งจาก R2/R4/R6
- ผลรวมและความสัมพันธ์ของตารางดี-เสียยึดคอลัมน์ตำแหน่งดาวใน R6 แล้วดึง R8/R10/R11
- เพิ่มเกณฑ์ภพเสีย: หินะ, อริ, มรณะ, พยายะ
- เพิ่มเกณฑ์กาลี โดยเลือกใช้ทักษาเดิมหรือทักษาจรได้
- ดาวที่เข้าเกณฑ์เสียแสดงตัวเลขเป็นสีแดงในตารางดี-เสีย
- เพิ่ม `data/good-bad-rules.json`
- เพิ่ม `src/good-bad-calculator.js`
- เพิ่ม `src/good-bad-renderer.js`
- เพิ่ม `docs/knowledge/KB-006_Manual_Override_and_Good_Bad_Table_v1.0.md`
- เพิ่ม `tools/test-logic.mjs`

## Structured v1.0
- แยก `index.html` ออกเป็น HTML / CSS / Data / Logic
- เพิ่ม JSON database สำหรับ Chart, Calendar, Taksa, Star Power, Relationships
- เพิ่ม Knowledge Base KB-001 ถึง KB-005
- เพิ่ม `AGENTS.md`, `PROJECT_STATE.md`, คู่มือ Architecture และ Data Editing
- รักษาฟังก์ชันหลักของ WebApp ปัจจุบัน: Chart, Taksa, Relationship, Highlight, Export PNG
- แยก Google Apps Script URL ไปที่ `src/config.js`
- Local JSON เป็น Source of Truth เพื่อให้ระบบเสถียรและแก้ข้อมูลได้ง่าย

## structured-v1.2
- ตารางดี-เสีย: แถวผลรวมแสดงเลขล้วนเหมือน R8 และความสัมพันธ์อยู่ด้านล่าง
- ขยายตัวเลือก "พิจารณากาลีจาก" ให้แสดง "ทักษาเดิม / ทักษาจร" ได้ชัดเจน
- ภพเสียทำสีแดงเฉพาะเลขที่อยู่ใน หินะ / อริ / มรณะ / พยายะ ไม่ทำแดงทั้งคอลัมน์
- ถ้าดาวเป็นกาลี เลขทั้ง 3 ตำแหน่งของดาวนั้นเป็นสีแดง และมีสัญลักษณ์สามเหลี่ยมแดงมุมบนซ้ายทุกช่อง
- เพิ่มตารางสรุปด้านขวา: หินะ / อริ / มรณะ / พยายะ / กาลี พร้อมเลขดาวและชื่อดาว
