const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: './public/uploads/',
  filename(req, file, cb) {
    const prefix = file.fieldname === 'video' ? 'video' : 'image';
    cb(null, `${prefix}-${Date.now()}${path.extname(file.originalname)}`);
  },
});

function checkFileType(file, cb) {
  if (file.fieldname === 'video') {
    const videoTypes = /mp4|webm|mov|quicktime/;
    const extname = videoTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = /video/.test(file.mimetype);

    if (extname && mimetype) {
      return cb(null, true);
    }

    const err = new Error('Videos only (mp4, webm, mov)');
    err.statusCode = 400;
    return cb(err);
  }

  const filetypes = /jpeg|jpg|png|webp/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  }

  const err = new Error('Images only');
  err.statusCode = 400;
  return cb(err);
}

const branchUpload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter(req, file, cb) {
    checkFileType(file, cb);
  },
}).fields([
  { name: 'images', maxCount: 20 },
  { name: 'video', maxCount: 1 },
]);

module.exports = branchUpload;
