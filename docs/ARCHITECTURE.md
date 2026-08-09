# Architecture — SevenStar Structured v1.0

## หลักการ
Repository แบ่งเป็น 4 ชั้น

### 1. Knowledge Layer — `docs/knowledge/`
เก็บกฎที่ผู้ใช้ยืนยัน เป็นเอกสารอ้างอิงต้นฉบับ

### 2. Data Layer — `data/`
เก็บข้อมูลที่โปรแกรมใช้จริงในรูป JSON เช่น ชื่อภพ กำลังดาว คู่ดาว ทักษา

### 3. Logic Layer — `src/`
คำนวณวัน เดือน ปี อายุ กำลังดาว ทักษา ความสัมพันธ์ และ interaction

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
 renderers.js
      ↓
 UI
```

## Google Sheets
`src/data-loader.js` ตรวจสอบ Google Apps Script ได้ แต่ Structured v1.0 ยังใช้ local JSON เป็นหลัก การเปลี่ยนให้ Google Sheets เป็น Source of Truth ต้องกำหนด schema ก่อน เพื่อไม่ให้ข้อมูลผิดรูปทำให้การคำนวณเสีย
