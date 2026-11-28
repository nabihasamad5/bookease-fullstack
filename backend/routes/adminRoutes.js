const router = require('express').Router();
const { getUsers, getStats } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect, authorize('admin'));
router.get('/users', getUsers);
router.get('/stats', getStats);

module.exports = router;
