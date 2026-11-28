const router = require('express').Router();
const c = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);
router.post('/', authorize('user'), c.createBooking);
router.get('/my', authorize('user'), c.getMyBookings);
router.get('/', authorize('provider', 'admin'), c.getAllBookings);
router.patch('/:id/status', authorize('provider', 'admin'), c.updateStatus);
router.patch('/:id/cancel', authorize('user'), c.cancelBooking);

module.exports = router;
