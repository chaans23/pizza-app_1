const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  pizza: { type: mongoose.Schema.Types.ObjectId, ref: 'Pizza', required: true },
  customization: {
    base: { name: String, price: Number },
    sauce: { name: String, price: Number },
    cheese: { name: String, price: Number },
    veggies: [{ name: String, price: Number }]
  },
  totalPrice: { type: Number, required: true },
  paymentId: { type: String },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
  orderStatus: {
    type: String,
    enum: ['Order Received', 'In Kitchen', 'Sent to Delivery'],
    default: 'Order Received'
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
