const express = require('express');
const multer = require('multer');
const { createEvent, getEvents, getEventById, deleteEvent } = require('../controllers/eventController');
const { verifyToken, isAdmin } = require('../middlewares/authMiddleware');
const router = express.Router();

// Konfigurasi penyimpanan file
const upload = multer({ dest: 'uploads/' });

// Jalur Membuat Konser (Hanya Admin)
router.post('/', verifyToken, isAdmin, upload.single('image'), createEvent);

// Jalur lainnya
router.get('/', getEvents);
router.get('/:id', getEventById);
router.delete('/:id', verifyToken, isAdmin, deleteEvent);

module.exports = router;