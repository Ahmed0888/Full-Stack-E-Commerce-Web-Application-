const Order = require('../model/orderModel');
const Product = require('../model/productModel');

// POST /api/order/place  (auth required)
const placeOrder = async (req, res) => {
    try {
        const { productId, quantity, color, paymentMethod, paymentDetails, shippingAddress } = req.body;
        if (!productId || !quantity || !paymentMethod || !shippingAddress) {
            return res.status(400).json({ message: "Missing required fields" });
        }
        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ message: "Product not found" });

        const order = await Order.create({
            user: req.user._id,
            product: productId,
            productName: product.name,
            quantity,
            color: color || 'Default',
            paymentMethod,
            paymentDetails: paymentMethod === 'card' ? paymentDetails : {},
            shippingAddress,
            totalPrice: product.price * quantity
        });
        res.status(201).json({ message: "Order placed successfully", success: true, order });
    } catch (err) {
        res.status(500).json({ message: "Order failed", err: err.message });
    }
};

// GET /api/order/all  (admin only)
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate('user', 'name email role')
            .populate('product', 'name price brand')
            .sort({ createdAt: -1 });
        res.status(200).json({ message: "Orders fetched", success: true, orders });
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch orders", err: err.message });
    }
};

// GET /api/order/my  (logged-in user)
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id })
            .populate('product', 'name price brand')
            .sort({ createdAt: -1 });
        res.status(200).json({ message: "Your orders fetched", success: true, orders });
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch orders", err: err.message });
    }
};

// PUT /api/order/updateStatus/:id  (admin only)
const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: "Invalid status value" });
        }

        const order = await Order.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        ).populate('user', 'name email');

        if (!order) return res.status(404).json({ message: "Order not found" });

        res.status(200).json({ message: "Order status updated", success: true, order });
    } catch (err) {
        res.status(500).json({ message: "Status update failed", err: err.message });
    }
};

module.exports = { placeOrder, getAllOrders, getMyOrders, updateOrderStatus };
