const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 1. FUNGSI DAFTAR USER BARU
const register = async (req, res) => {
  const { name, email, password, role, adminCode } = req.body;
  
  try {
    // Cek apakah email sudah ada
    const [existingUser] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existingUser.length > 0) {
      return res.status(400).json({ message: 'Email sudah terdaftar!' });
    }

    // Logika Role dan Validasi Kode Admin
    let userRole = 'user';
    if (role === 'admin') {
      // Ganti 'RAHASIA123' dengan kode rahasia yang Anda inginkan
      if (adminCode !== 'kodeadmin123') {
        return res.status(403).json({ message: 'Kode Admin salah! Anda tidak bisa mendaftar sebagai admin.' });
      }
      userRole = 'admin';
    }

    // Enkripsi password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    await pool.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, userRole]
    );

    res.status(201).json({ message: 'Registrasi berhasil! Silakan login.' });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan pada server', error: error.message });
  }
};

// 2. FUNGSI LOGIN USER
const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    
    if (users.length === 0) {
      return res.status(400).json({ message: 'Email atau password salah!' });
    }

    const user = users[0];

    // Cek kecocokan password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Email atau password salah!' });
    }

    // Generate Token (Menyertakan role dalam token untuk middleware)
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET || 'rahasia_konsertix_123', 
      { expiresIn: '24h' }
    );

    res.status(200).json({
      message: 'Login berhasil!',
      token,
      role: user.role
    });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan pada server', error: error.message });
  }
};

module.exports = { register, login };