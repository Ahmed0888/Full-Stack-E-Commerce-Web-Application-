const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const verifyAdmin = require('../middleware/verifyAdmin');
const { placeOrder, getAllOrders, getMyOrders, updateOrderStatus } = require('../Controllers/orderController');

router.post('/place', auth, placeOrder);
router.get('/all', auth, verifyAdmin, getAllOrders);
router.get('/my', auth, getMyOrders);
router.put('/updateStatus/:id', auth, verifyAdmin, updateOrderStatus); // NEW

module.exports = router;
