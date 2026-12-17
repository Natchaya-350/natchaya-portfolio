# โครงสร้างเว็บไซต์ Portfolio

- `src/components/` เนื้อหาแต่ละส่วนของหน้าเว็บ เช่น `header.html`, `hero.html`, `projects.html` และ `contact.html`
- `src/styles/` สไตล์แยกตามส่วนของหน้า และไฟล์ responsive สำหรับขนาดหน้าจอต่าง ๆ
- `src/scripts/` การทำงานแยกตามส่วน เช่น เมนูและการสลับภาษา
- `src/index.html` โครงหน้าที่กำหนดลำดับของแต่ละส่วน
- `dist/` ไฟล์เว็บที่ประกอบแล้ว เปิด `dist/index.html` ในเบราว์เซอร์ได้

หลังแก้ไขไฟล์ใน `src/` ให้เปิด Terminal ที่โฟลเดอร์ `portfolio` แล้วรัน:

```powershell
node build.cjs
```

จากนั้นรีเฟรชหน้าเว็บ ไฟล์ใน `dist/` จะถูกสร้างใหม่จาก `src/` จึงควรแก้ที่ `src/` เป็นหลัก ภาพและหน้า resume อยู่ใน `dist/` และแก้ไขได้โดยตรง

ไฟล์เรซูเม่ที่ปุ่ม Resume ใช้ดาวน์โหลดอยู่ที่ `dist/assets/Natchaya-Champa-Resume.pdf` หากต้องการอัปเดต ให้แทนที่ไฟล์นี้ด้วย PDF ฉบับใหม่โดยใช้ชื่อไฟล์เดิม

สำหรับ Vercel ให้ใช้โฟลเดอร์ `portfolio` เป็น Root Directory โดย `vercel.json` จะสั่งสร้างเว็บและเผยแพร่ไฟล์จาก `dist` อัตโนมัติ

## เพิ่มผลงาน

เปิด `src/components/projects.html` แล้วคัดลอก `<article class="project-card" ...>` ทั้งก้อนภายใน `<div class="project-list">` วางต่อจากการ์ดเดิม จากนั้นแก้ชื่อ คำอธิบาย เทคโนโลยี และลิงก์ GitHub ให้ตรงกับผลงานใหม่

- หากมีภาพผลงาน ให้วางไฟล์ใน `dist/assets/` และอ้างอิงด้วย `src="assets/ชื่อไฟล์"` พร้อมใส่คำอธิบายใน `alt`
- รัน `node build.cjs` แล้วรีเฟรชหน้าเว็บเพื่อดูการ์ดที่เพิ่ม

ไอคอนทักษะอยู่ใน `dist/assets/skill-icons/` โดยใช้ Material Icon Theme และ vscode-postgres ซึ่งเผยแพร่ภายใต้สัญญาอนุญาต MIT สำเนาสัญญาอนุญาตอยู่ในโฟลเดอร์เดียวกัน
