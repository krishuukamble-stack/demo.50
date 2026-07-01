const multer = require('multer');

// Vercel serverless functions have NO persistent disk — files written to
// disk vanish after the function call ends. So we keep the file in memory
// (req.file.buffer) and the controller saves it as base64 in MongoDB instead.
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') cb(null, true);
  else cb(new Error('Only PDF files are allowed'), false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 8 * 1024 * 1024 }, // 8 MB max (Vercel body limit is ~10MB)
});

module.exports = upload;
