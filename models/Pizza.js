const mongoose = require('mongoose');

const pizzaSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  image: { type: String },
  bases: [{ name: String, price: Number }],
  sauces: [{ name: String, price: Number }],
  cheeses: [{ name: String, price: Number }],
  veggies: [{ name: String, price: Number }],
  isAvailable: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Pizza', pizzaSchema);
