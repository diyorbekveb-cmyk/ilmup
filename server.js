const express = require('express');
const cors = require('cors');
const app = express();

// Portni sozlash (Vercel yoki Render kabi platformalar uchun ham mos keladi)
const PORT = process.env.PORT || 5000;

// So'rovlarni qabul qilish uchun sozlamalar
app.use(cors());
app.use(express.json());

// 1. Asosiy sahifa uchun yo'nalish (Test qilish uchun)
app.get('/', (req, res) => {
    res.send('Server muvaffaqiyatli ishlayapti!');
});

// 2. Frontend uchun ma'lumot jo'natadigan API yo'nalishi
app.get('/api/data', (req, res) => {
    res.json({
        status: "success",
        message: "Ma'lumotlar serverdan keldi!",
        data: [
            { id: 1, name: "Ilmupuz Loyihasi" },
            { id: 2, name: "Diyorbek" }
        ]
    });
});

// Serverni ishga tushirish
app.listen(PORT, () => {
    console.log(`Server ${PORT}-portda yondi: http://localhost:${PORT}`);
});
module.exports = app;