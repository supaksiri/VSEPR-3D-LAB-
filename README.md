# ⚗️ VSEPR 3D LAB – ภารกิจพิชิตรูปร่างโมเลกุล

สื่อการเรียนรู้เคมีแบบ Interactive 3D สำหรับนักเรียนมัธยมศึกษาตอนปลาย ม.4

---

## 📖 คำอธิบาย

VSEPR 3D LAB คือเว็บแอปพลิเคชันการศึกษาที่ช่วยให้นักเรียนเข้าใจ **ทฤษฎี VSEPR (Valence Shell Electron Pair Repulsion)** ผ่านโมเดล 3D แบบหมุนได้จริง พร้อมระบบแบบทดสอบแบบเกมที่มีใบประกาศนียบัตร เหมาะสำหรับใช้ในห้องเรียนและการเรียนรู้ด้วยตนเอง

---

## ✨ ฟีเจอร์หลัก

### 🏠 หน้า Home
- คำอธิบายทฤษฎี VSEPR เบื้องต้น
- การ์ดสรุป 6 แนวคิดหลัก (Bond Pair, Lone Pair, Electron Geometry, Molecular Geometry, Bond Angle, Hybridization)
- Mini Learning Box ช่วยสรุปแนวคิดสำคัญ
- โมเดล 3D หมุนอัตโนมัติบนหน้าหลัก

### 🔬 หน้า Learn 3D
- รูปแบบ VSEPR ครบ **13 แบบ** พร้อมโมเดล 3D
- หมุน 360° | ซูมเข้า-ออก | เลื่อนโมเดล
- ปุ่มควบคุม: Reset View, Show/Hide Lone Pair, Bond Angle, Auto Rotate, Screenshot
- แสดงข้อมูลครบ: AXE Formula, Bond Pair, Lone Pair, Steric Number, Electron/Molecular Geometry, Bond Angle, Hybridization, ตัวอย่างโมเลกุล
- คำอธิบายเชิงแนวคิดที่อัปเดตตามโมเดลที่เลือก

### 🧪 หน้า Build Molecule
- เลื่อน Slider เลือก Bond Pair (2-6) และ Lone Pair (0-3)
- ระบบคำนวณ Steric Number, AXE Formula, Electron Geometry, Molecular Geometry, Bond Angle, Hybridization อัตโนมัติ
- สร้างโมเดล 3D ที่ถูกต้องตามทฤษฎีทันที
- แสดงข้อความแจ้งเตือนเมื่อค่าเกินขอบเขต

### ⚖️ หน้า Compare
- เปรียบเทียบโมเลกุล 2 แบบพร้อมกัน
- Preset ปุ่มลัด 5 คู่ (CH₄/NH₃, NH₃/H₂O, BF₃/SO₂, PCl₅/SF₄, SF₆/XeF₄)
- ตารางเปรียบเทียบข้อมูลทุกด้าน
- คำอธิบายเชิงแนวคิดที่ช่วยให้เข้าใจความแตกต่าง
- โมเดล 3D แสดงพร้อมกันสองตัว

### 🎮 หน้า Challenge Quiz
- แบบทดสอบ **30 ข้อ** สุ่มลำดับ
- ระบบหัวใจ 3 ดวง | คะแนน | Progress Bar | Level Badge (Beginner/Intermediate/Advanced)
- ใบ้ได้ 3 ครั้ง (ตัดตัวเลือกผิดออก)
- Feedback ทันที พร้อมคำอธิบายเมื่อตอบผิด
- 6 รูปแบบคำถาม: AXE→รูปร่าง, โมเลกุล→AXE, BP/LP→ชื่อ, ชื่อ→มุมพันธะ, รูปร่าง→Hybridization ฯลฯ

### 🏆 หน้า Certificate
- ใบประกาศนียบัตรพร้อมชื่อผู้เรียน, คะแนน, Badge
- 4 ระดับ Badge: VSEPR Master / Molecular Explorer / Chemistry Learner / Keep Practicing
- ปุ่ม Print Certificate

---

## 📁 โครงสร้างไฟล์

```
vsepr3d/
├── index.html      # โครงสร้างหน้าเว็บทั้งหมด
├── style.css       # สไตล์ชีต Bright Science Theme
├── script.js       # ตรรกะ Three.js 3D + Quiz + Compare + Build
└── README.md       # ไฟล์นี้
```

---

## 🚀 วิธีเปิดใช้งาน

### วิธีที่ 1: เปิดโดยตรง (Local)
1. ดาวน์โหลดไฟล์ทั้ง 3 ไฟล์ (`index.html`, `style.css`, `script.js`) ไว้ในโฟลเดอร์เดียวกัน
2. เปิดไฟล์ `index.html` ด้วย **Google Chrome** หรือ **Firefox**
3. พร้อมใช้งานทันที (ไม่ต้องติดตั้ง Server)

### วิธีที่ 2: GitHub Pages
ดูส่วนถัดไป

---

## 🌐 วิธีอัปโหลดขึ้น GitHub Pages

1. สร้าง Account บน [github.com](https://github.com) (หากยังไม่มี)
2. สร้าง Repository ใหม่ ตั้งชื่อ เช่น `vsepr3d-lab`
3. อัปโหลดไฟล์ทั้ง 3 ไฟล์ขึ้น Repository
4. ไปที่ **Settings → Pages**
5. เลือก Source: **main branch** → root (`/`)
6. กด **Save**
7. รอสักครู่ จะได้ URL: `https://[username].github.io/vsepr3d-lab/`

---

## 🧬 วิธีแก้ไขข้อมูล VSEPR

ข้อมูลทั้งหมดอยู่ในตัวแปร `VSEPR_DATA` ในไฟล์ `script.js` บรรทัดต้น ๆ

**ตัวอย่างโครงสร้าง:**
```javascript
const VSEPR_DATA = {
  AX4: {
    id: 'AX4',
    axe: 'AX₄',
    name: 'Tetrahedral',
    nameThai: 'ทรงสี่หน้า',
    bp: 4, lp: 0, sn: 4,
    electronGeom: 'Tetrahedral',
    molecularGeom: 'Tetrahedral',
    bondAngle: '109.5°',
    hybridization: 'sp³',
    examples: ['CH₄', 'CCl₄'],
    description: 'คำอธิบาย...',
    positions: [[1.15,1.15,1.15], ...],  // ตำแหน่ง X atoms ใน 3D
    lpPositions: []                        // ตำแหน่ง Lone Pair
  }
  // ...
};
```

**การแก้ไขข้อมูล Quiz:**
ข้อสอบอยู่ในตัวแปร `QUESTIONS` ใน `script.js` รูปแบบ:
```javascript
{
  q: 'คำถาม?',
  opts: ['ตัวเลือก1','ตัวเลือก2','ตัวเลือก3','ตัวเลือก4'],
  ans: 0,           // index ของตัวเลือกที่ถูก (0-3)
  explain: 'คำอธิบายเมื่อตอบ'
}
```

---

## 🗒️ หมายเหตุทางเทคนิค

- ใช้ **Three.js r128** ผ่าน CDN (ไม่ต้องติดตั้ง)
- ใช้ **OrbitControls** สำหรับการหมุนโมเดล 3D
- ไม่ใช้ npm, React, หรือ Backend
- Responsive: รองรับมือถือ แท็บเล็ต และคอมพิวเตอร์
- รองรับ GitHub Pages และ Static Hosting ทุกชนิด

---

## 👩‍🏫 เครดิตผู้จัดทำ

**จัดทำโดย:** ครูสุพักตร์ศิริ พืชสิงห์  
**โรงเรียน:** โพธิ์ศรีสว่างวิทยา  
**วิชา:** เคมี ม.4 – ทฤษฎี VSEPR และรูปร่างโมเลกุล  
**เทคโนโลยี:** HTML5 | CSS3 | JavaScript | Three.js

---

*VSEPR 3D LAB – เรียนรู้รูปร่างโมเลกุลแบบ 3D หมุนได้จริง เข้าใจ VSEPR อย่างแม่นยำ* ⚗️
