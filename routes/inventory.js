const express = require('express');
const router = express.Router();
const { getInventory, updateInventory } = require('../controllers/inventoryController');
const { adminProtect } = require('../middleware/authMiddleware');

router.get('/', adminProtect, getInventory);
router.put('/', adminProtect, updateInventory);

module.exports = router;