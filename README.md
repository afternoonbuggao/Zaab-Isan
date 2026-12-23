# แซ่บทั่วไทย / Zaab Thailand

เกมทำอาหารอีสานบนเว็บ เล่นได้ทั้งมือถือและคอม มีภาษาไทยและอังกฤษ
An Isan street-food cooking game for the browser, in Thai and English.

## เล่นเลย / Play

https://afternoonbuggao.github.io/Zaab-Isan/

## เปิดบนเครื่องตัวเอง / Run locally

ไม่ต้องติดตั้งหรือ build / No install or build step:

```
python3 -m http.server 8000
```

แล้วเปิด http://localhost:8000

## ไฟล์ / Files

- `index.html`, `style.css`: หน้าจอ / screens
- `game.js`: กติกา ด่าน บอส ราคา และข้อความ 2 ภาษา / rules, levels, bosses, prices, text
- `art.js`: เรียกใช้ภาพใน `img/` / image helpers
- `audio.js`: เพลงและเสียงสังเคราะห์ / synthesised music and effects
- `src/`: สคริปต์ที่ใช้สร้างภาพ เกมไม่ได้ใช้ตอนเล่น / art scripts, not needed to play

ภาพตัวละครและอาหารบางส่วนตัดจากภาพตัวอย่าง ตรวจสิทธิ์ก่อนเผยแพร่
Some character and food art was cut from reference images. Check the rights before making this public.
