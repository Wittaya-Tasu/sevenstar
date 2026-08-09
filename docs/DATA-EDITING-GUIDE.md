# Data Editing Guide — SevenStar Structured v1.3

แก้ข้อมูลโดยเลือกไฟล์ตามชนิดข้อมูล ไม่ควรฝังกฎกลับเข้า `index.html`

| สิ่งที่ต้องการแก้ | ไฟล์ |
|---|---|
| ชื่อภพ / โครงสร้าง R1–R11 | `data/chart-layout.json` |
| วัน เดือน ปีนักษัตร / ชื่อดาวพื้นฐาน | `data/calendar-mapping.json` |
| กำลังดาว 3–21 | `data/star-power.json` |
| คู่มิตร / คู่ศัตรู / คู่ธาตุ / กำลังตัวเอง | `data/relationships.json` |
| ตารางและเส้นทางทักษา | `data/taksa.json` |
| ภพเสีย / กาลี / โหมดตารางดี-เสีย | `data/good-bad-rules.json` |
| ความหมายทักษา | `data/interpretations/taksa-meanings.json` |
| ความหมายภพ | `data/interpretations/houses.json` |
| ความหมายดาว | `data/interpretations/stars.json` |
| คำอ่านความสัมพันธ์ | `data/interpretations/relationships.json` |
| สี / ขนาด / Responsive UI | `assets/css/main.css` |

## Manual Override

Manual Override เป็น State ชั่วคราวใน `src/app.js` ไม่ใช่ฐานข้อมูล จึงไม่ต้องเพิ่มช่อง Override ใน JSON

## ตารางดี-เสีย

กฎปัจจุบัน:

```json
{
  "badHouses": ["หินะ", "อริ", "มรณะ", "พยายะ"],
  "badTaksaName": "กาลี"
}
```

หากในอนาคตต้องเพิ่ม/ลดภพเสีย ให้แก้ `data/good-bad-rules.json` ก่อน และอัปเดต Knowledge Base ที่เกี่ยวข้องให้ตรงกัน


## v1.3 — โหมดปิดทักษาและ R7/R9 Highlight

- ตัวเลือก `ปิดทักษา / ทักษาเดิม / ทักษาจร` อยู่ใน `data/good-bad-rules.json` → `taksaModes`
- เมื่อ `taksaMode = none` ตารางดี-เสียจะไม่ใช้กาลี แต่ยังใช้ `badHouses` ตามปกติ
- สีเทา R7/R9 เป็น Logic ใน `src/app.js`: หาชื่อดาวที่อยู่ทั้งใน R7 และ R9 แล้ว Highlight ทุกตำแหน่งของชื่อนั้น ไม่พิจารณาว่าอยู่คอลัมน์เดียวกันหรือไม่
