const express = require('express');
const { register, login } = require('../controllers/authController'); // <-- Ambil fungsi login juga
const router = express.Router();

// Jalur URL Register: POST http://localhost:5000/api/auth/register
router.post('/register', register);

// Jalur URL Login: POST http://localhost:5000/api/auth/login
router.post('/login', login); // <-- Tambahkan baris ini

module.exports = router;