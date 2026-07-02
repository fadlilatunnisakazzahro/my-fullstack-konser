const pool = require('../config/db');

// 1. FUNGSI MEMBUAT EVENT
const createEvent = async (req, res) => {
  const { title, artist, description, date, time, venue, price, price_vip, total_tickets } = req.body;
  const image = req.file ? `/uploads/${req.file.filename}` : null;
  
  try {
    const available_tickets = total_tickets;
    await pool.query(
      `INSERT INTO events (title, artist, description, date, time, venue, price, price_vip, total_tickets, available_tickets, image) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, artist, description, date, time, venue, price, price_vip, total_tickets, available_tickets, image]
    );
    res.status(201).json({ message: 'Event konser berhasil dibuat!' });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// 2. FUNGSI GET ALL
const getEvents = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM events ORDER BY id DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// 3. FUNGSI GET BY ID
const getEventById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query('SELECT * FROM events WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Event tidak ditemukan!' });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// 4. FUNGSI DELETE
const deleteEvent = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM events WHERE id = ?', [id]);
    res.json({ message: 'Event berhasil dihapus!' });
  } catch (error) {
    res.status(500).json({ message: 'Gagal menghapus event', error: error.message });
  }
};

module.exports = { createEvent, getEvents, getEventById, deleteEvent };