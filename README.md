# SevenStar WebApp — Structured v1.0

WebApp “เลข 7 ตัว 4 ฐาน” สำหรับ GitHub Pages โดยแยก **ข้อมูล**, **กฎคำนวณ**, **UI**, และ **องค์ความรู้** ออกจาก `index.html` เพื่อให้แก้ไขและขยายระบบได้ง่าย

## ใช้แทน Repository เดิม

1. สำรอง Repository ปัจจุบันก่อน
2. ลบไฟล์เก่าที่ root (หรือสร้าง branch สำรอง)
3. อัปโหลด **เนื้อหาภายในโฟลเดอร์นี้** ไปที่ root ของ Repository `sevenstar`
4. GitHub Pages ต้องชี้ไปที่ branch `main` / root
5. เปิด `https://wittaya-tasu.github.io/sevenstar/`

> ห้ามอัปโหลดโฟลเดอร์ `7star-webapp-structured-v1` ซ้อนเข้าไปอีกชั้น เพราะ `index.html` ต้องอยู่ที่ root

## โครงสร้าง

```text
sevenstar/
├── index.html
├── AGENTS.md
├── README.md
├── PROJECT_STATE.md
├── CHANGELOG.md
├── .nojekyll
├── assets/
│   └── css/main.css
├── data/
│   ├── chart-layout.json
│   ├── calendar-mapping.json
│   ├── star-power.json
│   ├── relationships.json
│   ├── taksa.json
│   └── interpretations/
├── src/
│   ├── app.js
│   ├── config.js
│   ├── data-loader.js
│   ├── chart-calculator.js
│   ├── taksa-calculator.js
│   ├── relationships.js
│   ├── renderers.js
│   └── export-image.js
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DATA-EDITING-GUIDE.md
│   └── knowledge/
│       ├── KB-001_Birth_Data_Mapping_v1.0.md
│       ├── KB-002_Chart_Layout_v1.0.md
│       ├── KB-003_Taksa_System_v1.0.md
│       ├── KB-004_Star_Power_Mapping_v1.0.md
│       └── KB-005_Relationship_Rules_v1.0.md
└── tools/
    └── validate-data.mjs
```

## Source of Truth

- ความรู้/กฎที่ผู้ใช้ยืนยัน: `docs/knowledge/`
- ข้อมูลที่ WebApp ใช้จริง: `data/*.json`
- Logic คำนวณ: `src/`
- หน้าตา: `assets/css/main.css`
- `index.html`: โครง HTML เท่านั้น

## Google Sheets

URL ของ Google Apps Script ถูกแยกไว้ที่ `src/config.js` แล้ว ระบบยังตรวจสอบการเชื่อมต่อเหมือนเวอร์ชันเดิม แต่ **ยังไม่ใช้ข้อมูล remote เป็น Source of Truth อัตโนมัติ** เพื่อป้องกัน schema ไม่ตรงกัน การเชื่อม Google Sheets ให้เป็นฐานข้อมูลจริงควรทำเป็นขั้นถัดไปหลังนิยาม schema ชัดเจน

## ตรวจข้อมูลก่อน Deploy

ถ้ามี Node.js:

```bash
node tools/validate-data.mjs
```

