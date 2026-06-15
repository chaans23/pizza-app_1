const express = require('express');
const router = express.Router();
const {
  placeOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus
} = require('../controllers/orderController');
const { protect, adminProtect } = require('../middleware/authMiddleware');

router.post('/', protect, placeOrder);
router.get('/myorders', protect, getUserOrders);
router.get('/all', adminProtect, getAllOrders);
router.put('/:id/status', adminProtect, updateOrderStatus);

module.exports = router;
