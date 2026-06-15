const Order = require('../models/Order');
const Inventory = require('../models/Inventory');

// Place order
exports.placeOrder = async (req, res) => {
  try {
    const { pizza, customization, totalPrice, paymentId } = req.body;

    const order = new Order({
      user: req.user.id,
      pizza,
      customization,
      totalPrice,
      paymentId,
      paymentStatus: 'paid'
    });

    await order.save();

    // Update inventory
    const inventory = await Inventory.findOne();
    if (inventory) {
      if (customization.base) {
        const item = inventory.bases.find(b => b.name === customization.base.name);
        if (item) item.quantity -= 1;
      }
      if (customization.sauce) {
        const item = inventory.sauces.find(s => s.name === customization.sauce.name);
        if (item) item.quantity -= 1;
      }
      if (customization.cheese) {
        const item = inventory.cheeses.find(c => c.name === customization.cheese.name);
        if (item) item.quantity -= 1;
      }
      if (customization.veggies) {
        customization.veggies.forEach(v => {
          const item = inventory.veggies.find(veg => veg.name === v.name);
          if (item) item.quantity -= 1;
        });
      }
      await inventory.save();
    }

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Get user orders
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).populate('pizza');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Get all orders (admin)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('pizza').populate('user', 'name email');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Update order status (admin)
exports.updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus: req.body.orderStatus },
      { new: true }
    );
    res.json(order);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};