require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');


const app = express();
const PORT = process.env.PORT || 3000;


// Allow cross-origin (like FCC tests)
app.use(cors());


// Serve static client
app.use('/public', express.static(path.join(__dirname, 'public')));


// Home page
app.get('/', (req, res) => {
res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


// Multer storage (memory is fine; we only read metadata)
const storage = multer.memoryStorage();
const upload = multer({ storage });


// API: POST /api/fileanalyse
app.post('/api/fileanalyse', upload.single('upfile'), (req, res) => {
if (!req.file) {
return res.status(400).json({ error: 'No file uploaded' });
}


const { originalname, mimetype, size } = req.file;


return res.json({
name: originalname,
type: mimetype,
size: size
});
});


// Health check (optional)
app.get('/api/health', (req, res) => {
res.json({ ok: true });
});


app.listen(PORT, () => {
console.log(`File Metadata Microservice running on http://localhost:${PORT}`);
});