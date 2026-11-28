const router = require('express').Router();
const c = require('../controllers/serviceController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', c.getServices);
router.get('/mine', protect, authorize('provider', 'admin'), c.getMyServices); // before '/:id'
router.post('/', protect, authorize('provider', 'admin'), c.createService);
router.get('/:id/availability', c.getAvailability);
router.get('/:id', c.getService);
router.put('/:id', protect, authorize('provider', 'admin'), c.updateService);
router.delete('/:id', protect, authorize('provider', 'admin'), c.deleteService);

module.exports = router;
