const express = require('express');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

const app = express();
app.use(express.static(__dirname));

cloudinary.config({
  cloud_name: 'YOUR_CLOUD_NAME',
  api_key: 'YOUR_API_KEY',
  api_secret: 'YOUR_API_SECRET'
});

/* Cloudinary storage */
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'uploads'
  }
});

/* ✅ File validation */
const upload = multer({
  storage,
  limits: {
    fileSize: 2 * 1024 * 1024   // 2MB
  },
  fileFilter: (req, file, cb) => {
    if (
      file.mimetype === 'image/jpeg' ||
      file.mimetype === 'image/png'
    ) {
      cb(null, true);   // accept file
    } else {
      cb(new Error('Only JPG & PNG images allowed'), false);
    }
  }
});

/* Upload route */
app.post('/upload', upload.single('image'), (req, res) => {
  res.send(`
    <h3>Upload Successful ✅</h3>
    <img src="${req.file.path}" width="300"/>
  `);
});

/* Error handling */
app.use((err, req, res, next) => {
  res.send(`<h3>Error ❌</h3><p>${err.message}</p>`);
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
