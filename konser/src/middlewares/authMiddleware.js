const jwt = require('jsonwebtoken');

// 1. MIDDLEWARE UNTUK MENGECEK APAKAH USER SUDAH LOGIN
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Akses ditolak! Token tidak ditemukan.' });
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    
    // Menyimpan data user (id & role) ke req.user
    req.user = verified;
    
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Token tidak valid atau sudah kadaluwarsa!' });
  }
};

// 2. MIDDLEWARE UNTUK MENGECEK APAKAH USER ADALAH ADMIN
const isAdmin = (req, res, next) => {
  // Menambahkan pengecekan apakah req.user ada untuk menghindari crash
  if (req.user && req.user.role === 'admin') {
    next(); // Lanjut jika dia admin
  } else {
    return res.status(403).json({ message: 'Akses ditolak! Fitur ini khusus untuk Admin.' });
  }
};

module.exports = { verifyToken, isAdmin };