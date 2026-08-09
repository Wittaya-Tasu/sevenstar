# AI Agent Instructions — SevenStar

## Project
ระบบเลข 7 ตัว 4 ฐาน เป็น Static Web App สำหรับ GitHub Pages

## Source of Truth Priority
1. `docs/knowledge/` = กฎ/องค์ความรู้ที่ผู้ใช้ยืนยัน
2. `data/*.json` = ข้อมูลที่ WebApp ใช้จริง
3. `src/*.js` = การนำกฎไปคำนวณ
4. `index.html` และ `assets/css/main.css` = โครงหน้าและ UI

หาก KB กับ JSON ขัดกัน **ห้ามเดา** ให้แจ้งผู้ใช้ก่อนแก้กฎ

## Mandatory Rules
- ห้ามย้ายฐานข้อมูลหรือกฎโหราศาสตร์กลับไปฝังใน `index.html`
- ข้อมูลที่เปลี่ยนบ่อยต้องอยู่ใน `data/`
- กฎคำนวณต้องอยู่ใน `src/`
- CSS ต้องอยู่ใน `assets/css/main.css`
- ก่อนแก้กฎคำนวณ ให้อ่าน KB ที่เกี่ยวข้องก่อน
- ห้ามสร้างกฎโหราศาสตร์ใหม่จากความรู้ทั่วไปโดยไม่ได้รับการยืนยันจากผู้ใช้
- รักษาความเข้ากันได้กับ GitHub Pages (Static Hosting)
- ไม่เพิ่ม Backend โดยไม่ได้รับอนุมัติ
- ทุกการเปลี่ยนแปลงสำคัญให้อัปเดต `PROJECT_STATE.md` และ `CHANGELOG.md`

## UI Principles
- ภาษาไทยอ่านง่าย ใช้ Sarabun
- ตัวเลขบน Main Chart เด่นกว่าข้อความ
- รองรับ Desktop, iPad และมือถือ
- หลีกเลี่ยง inline style
- สีและขนาดหลักควรแก้ได้ผ่าน CSS variables

## Data Editing
อ่าน `docs/DATA-EDITING-GUIDE.md` ก่อนเพิ่มหรือแก้ข้อมูล

## Testing
หลังแก้ `data/*.json` ให้รัน:

```bash
node tools/validate-data.mjs
```

และทดสอบอย่างน้อย:
- 12 เม.ย. 2527 = ปีฉลู
- 13 เม.ย. 2527 = ปีชวด
- ผลรวม 12 = ราหู / ดาว 8
- ผลรวม 9,11,13,14,16,18 ไม่คำนวณคู่ดาว
- ดาวเหมือนกัน = กำลังตัวเอง
