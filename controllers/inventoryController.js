const Inventory = require('../models/Inventory');
const sendEmail = require('../utils/sendEmail');

// Get inventory
exports.getInventory = async (req, res) => {
  try {
    const inventory = await Inventory.findOne();
    res.json(inventory);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// Update inventory
exports.updateInventory = async (req, res) => {
  try {
    let inventory = await Inventory.findOne();
    if (!inventory) {
      inventory = new Inventory(req.body);
    } else {
      Object.assign(inventory, req.body);
    }
    await inventory.save();

    // Check thresholds and send email alerts
    const checkAndAlert = async (items, category) => {
      for (const item of items) {
        if (item.quantity <= item.threshold) {
          await sendEmail(
            process.env.EMAIL_USER,
            `Low Stock Alert - ${category}`,
            `${item.name} is running low. Current quantity: ${item.quantity}`
          );
        }
      }
    };

    if (inventory.bases) await checkAndAlert(inventory.bases, 'Pizza Base');
    if (inventory.sauces) await checkAndAlert(inventory.sauces, 'Sauce');
    if (inventory.cheeses) await checkAndAlert(inventory.cheeses, 'Cheese');
    if (inventory.veggies) await checkAndAlert(inventory.veggies, 'Veggies');
    if (inventory.meats) await checkAndAlert(inventory.meats, 'Meat');

    res.json(inventory);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};