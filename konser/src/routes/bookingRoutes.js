const express = require('express');
const router = express.Router();
const { bookTicket, getUserBookings } = require('../controllers/bookingController');
const { verifyToken } = require('../middlewares/authMiddleware'); // Pastikan path benar

router.post('/', verifyToken, bookTicket);
router.get('/my-orders', verifyToken, getUserBookings);

module.exports = router;