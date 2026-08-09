# Architecture — SevenStar Structured v1.1

## หลักการ
Repository แบ่งเป็น 4 ชั้น

### 1. Knowledge Layer — `docs/knowledge/`
เก็บกฎที่ผู้ใช้ยืนยัน เป็นเอกสารอ้างอิงต้นฉบับ

### 2. Data Layer — `data/`
เก็บข้อมูลที่โปรแกรมใช้จริงในรูป JSON เช่น ชื่อภพ กำลังดาว คู่ดาว ทักษา และเกณฑ์ตารางดี-เสีย

### 3. Logic Layer — `src/`
คำนวณวัน เดือน ปี อายุ กำลังดาว ทักษา ความสัมพันธ์ Manual Override และตารางดี-เสีย

### 4. Presentation Layer — `index.html` + `assets/css/`
แสดง UI เท่านั้น ไม่ควรเก็บกฎโหราศาสตร์

## Data Flow

```text
Knowledge Base
      ↓
 data/*.json
      ↓
 data-loader.js
      ↓
 calculators / rules
      ↓
 app.js
      ↓
 renderers
      ↓
 UI
```

## Manual Override Flow

```text
วันเกิดจริง
   ↓
คำนวณ Base Number: วัน / เดือน / ปี
   ↓
Manual Override (ถ้ามี)
   ↓
Effective Number
   ↓
Main Chart + Taksa + Good/Bad Table
```

อายุเต็มและอายุย่างต้องคำนวณจากวันเกิดจริงเสมอ แม้มี Manual Override

## Good/Bad Table Flow

```text
Main Chart ล่าสุด
   ↓
จัดกลุ่มดาว 1–7 จาก R2/R4/R6
   ↓
ผูกชื่อภพจาก R1/R3/R5
   ↓
หาตำแหน่งดาวใน R6
   ↓
ดึง R8 + R10 + R11 จากคอลัมน์เดียวกัน
   ↓
ตรวจ badHouses + กาลีเดิม/จร
   ↓
Render ตารางดี-เสีย
```

กฎตารางดี-เสียเก็บใน `data/good-bad-rules.json` ส่วน Logic อยู่ใน `src/good-bad-calculator.js`

## Google Sheets
`src/data-loader.js` ตรวจสอบ Google Apps Script ได้ แต่ Structured v1.1 ยังใช้ local JSON เป็นหลัก การเปลี่ยนให้ Google Sheets เป็น Source of Truth ต้องกำหนด schema ก่อน
