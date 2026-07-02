const db = require('../config/db');

const bookTicket = async (req, res) => {
  const { event_id, quantity, type } = req.body; 
  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    // Mengambil price dan price_vip dari tabel events
    const [events] = await connection.query(
      'SELECT price, price_vip, total_tickets FROM events WHERE id = ? FOR UPDATE', 
      [event_id]
    );
    
    if (events.length === 0) { 
      await connection.rollback(); 
      return res.status(404).json({ message: 'Event tidak ditemukan' }); 
    }
    
    const event = events[0];
    if (event.total_tickets < quantity) { 
      await connection.rollback(); 
      return res.status(400).json({ message: 'Tiket tidak cukup' }); 
    }

    // Logika penentuan harga berdasarkan tipe tiket yang dipilih
    const unitPrice = type === 'VIP' ? event.price_vip : event.price;
    const total_price = unitPrice * quantity;

    // Menyimpan 'type' dan 'total_price' yang sudah disesuaikan
    await connection.query(
      'INSERT INTO bookings (user_id, event_id, quantity, total_price, ticket_type) VALUES (?, ?, ?, ?, ?)', 
      [req.user.id, event_id, quantity, total_price, type]
    );

    await connection.query('UPDATE events SET total_tickets = total_tickets - ? WHERE id = ?', [quantity, event_id]);
    
    await connection.commit();
    res.status(201).json({ message: 'Tiket berhasil dipesan!', totalPrice: total_price });
  } catch (err) {
    if (connection) await connection.rollback();
    res.status(500).json({ message: 'Server Error' });
  } finally {
    if (connection) connection.release();
  }
};

const getUserBookings = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT b.id, b.quantity, b.total_price, b.booking_date, b.ticket_type, 
              e.title, e.venue, e.date 
       FROM bookings b 
       JOIN events e ON b.event_id = e.id 
       WHERE b.user_id = ? 
       ORDER BY b.booking_date DESC`,
      [req.user.id]
    );
    res.status(200).json(rows);
  } catch (err) {
    console.error("Error Database:", err); // Lihat terminal Anda!
    res.status(500).json({ message: 'Database Error', error: err.message });
  }
};

module.exports = { bookTicket, getUserBookings };