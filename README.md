# SevenStar WebApp — Structured v1.3

WebApp “เลข 7 ตัว 4 ฐาน” สำหรับ GitHub Pages โดยแยก **ข้อมูล**, **กฎคำนวณ**, **UI**, และ **องค์ความรู้** ออกจาก `index.html` เพื่อให้แก้ไขและขยายระบบได้ง่าย

## ฟังก์ชันสำคัญถึง v1.3

- Manual Override เลขฐาน วัน / เดือน / ปี หลังคำนวณ
- Override เลขวันแล้วคำนวณทักษาเดิมและทักษาจรใหม่
- อายุยังคงยึดวันเกิดจริง
- ตาราง “ดี-เสีย” ใต้ Main Chart เรียงดาว 1–7
- ผลรวม/ความสัมพันธ์ของดาวในตารางดี-เสียยึดตำแหน่งดาวใน R6 แล้วดึง R8/R10/R11
- เกณฑ์เสียจากภพ หินะ / อริ / มรณะ / พยายะ และทักษา กาลี
- เลือกพิจารณากาลีจากทักษาเดิมหรือทักษาจรได้

- ตารางดี-เสียเลือก `ปิดทักษา / ทักษาเดิม / ทักษาจร` ได้
- ตารางสรุปด้านขวาใช้ชื่อ “สรุปตำแหน่งเสีย” และจัดระดับเดียวกับตารางดี-เสีย
- R7/R9 ไฮไลท์สีเทาจากชื่อดาวที่ซ้ำกันระหว่างทั้งสองแถวแบบข้ามคอลัมน์

## ใช้แทน Repository เดิม

1. สำรอง Repository ปัจจุบันก่อน
2. ลบไฟล์เก่าที่ root หรือสร้าง branch สำรอง
3. อัปโหลด **เนื้อหาภายในโฟลเดอร์นี้** ไปที่ root ของ Repository `sevenstar`
4. GitHub Pages ต้องชี้ไปที่ branch `main` / root
5. เปิดหน้า GitHub Pages ของโปรเจกต์เพื่อตรวจสอบ

> ห้ามอัปโหลดโฟลเดอร์นี้ซ้อนเข้าไปอีกชั้น เพราะ `index.html` ต้องอยู่ที่ root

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
│   ├── good-bad-rules.json
│   └── interpretations/
├── src/
│   ├── app.js
│   ├── config.js
│   ├── data-loader.js
│   ├── chart-calculator.js
│   ├── taksa-calculator.js
│   ├── relationships.js
│   ├── renderers.js
│   ├── good-bad-calculator.js
│   ├── good-bad-renderer.js
│   └── export-image.js
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DATA-EDITING-GUIDE.md
│   └── knowledge/
│       ├── KB-001_Birth_Data_Mapping_v1.0.md
│       ├── KB-002_Chart_Layout_v1.0.md
│       ├── KB-003_Taksa_System_v1.0.md
│       ├── KB-004_Star_Power_Mapping_v1.0.md
│       ├── KB-005_Relationship_Rules_v1.0.md
│       ├── KB-006_Manual_Override_and_Good_Bad_Table_v1.0.md
│       ├── KB-006_Manual_Override_and_Good_Bad_Table_v1.1.md
│       └── KB-006_Manual_Override_and_Good_Bad_Table_v1.2.md
└── tools/
    ├── validate-data.mjs
    └── test-logic.mjs
```

## Source of Truth

- ความรู้/กฎที่ผู้ใช้ยืนยัน: `docs/knowledge/`
- ข้อมูลที่ WebApp ใช้จริง: `data/*.json`
- Logic คำนวณ: `src/`
- หน้าตา: `assets/css/main.css`
- `index.html`: โครง HTML เท่านั้น

## แก้กฎตารางดี-เสีย

แก้ที่:

```text
data/good-bad-rules.json
```

เช่น รายชื่อภพเสีย หรือค่าเริ่มต้นของโหมดทักษา โดยไม่ต้องแก้ `index.html`

## Google Sheets

URL ของ Google Apps Script อยู่ที่ `src/config.js` ระบบตรวจสอบการเชื่อมต่อได้ แต่ยังใช้ Local JSON เป็น Source of Truth จนกว่าจะกำหนด Remote Schema ชัดเจน

## ตรวจข้อมูลและ Logic ก่อน Deploy

ถ้ามี Node.js:

```bash
node tools/validate-data.mjs
node tools/test-logic.mjs
```
