const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  bases: [{ name: String, quantity: Number, threshold: Number }],
  sauces: [{ name: String, quantity: Number, threshold: Number }],
  cheeses: [{ name: String, quantity: Number, threshold: Number }],
  veggies: [{ name: String, quantity: Number, threshold: Number }],
  meats: [{ name: String, quantity: Number, threshold: Number }]
}, { timestamps: true });

module.exports = mongoose.model('Inventory', inventorySchema);