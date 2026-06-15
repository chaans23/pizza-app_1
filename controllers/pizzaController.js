const Pizza = require('../models/Pizza');

// Get all pizzas
exports.getAllPizzas = async (req, res) => {
  try {
    const pizzas = await Pizza.find({ isAvailable: true });
    res.json(pizzas);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Get single pizza
exports.getPizzaById = async (req, res) => {
  try {
    const pizza = await Pizza.findById(req.params.id);
    if (!pizza) return res.status(404).json({ msg: 'Pizza not found' });
    res.json(pizza);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Create pizza (admin only)
exports.createPizza = async (req, res) => {
  try {
    const pizza = new Pizza(req.body);
    await pizza.save();
    res.status(201).json(pizza);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Update pizza (admin only)
exports.updatePizza = async (req, res) => {
  try {
    const pizza = await Pizza.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(pizza);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Delete pizza (admin only)
exports.deletePizza = async (req, res) => {
  try {
    await Pizza.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Pizza deleted' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
