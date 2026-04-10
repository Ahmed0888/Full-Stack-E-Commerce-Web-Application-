const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'finalusers',
        required: true
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Products',       // ✅ "Products" — productModel mein yahi naam hai
        required: true
    },
    productName: { type: String },
    quantity: { type: Number, required: true, default: 1 },
    color: { type: String, default: 'Default' },
    paymentMethod: { type: String, enum: ['cod', 'card'], required: true },
    paymentDetails: {
        cardNumber: { type: String },
        cardHolder: { type: String },
        expiry: { type: String },
        cvv: { type: String }
    },
    shippingAddress: {
        street: { type: String, required: true },
        city: { type: String, required: true },
        phone: { type: String, required: true }
    },
    status: { type: String, default: 'pending' },
    totalPrice: { type: Number }
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);
module.exports = Order;
