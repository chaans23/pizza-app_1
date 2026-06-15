const express = require('express');
const router = express.Router();
const {
  getAllPizzas,
  getPizzaById,
  createPizza,
  updatePizza,
  deletePizza
} = require('../controllers/pizzaController');
const { adminProtect } = require('../middleware/authMiddleware');

router.get('/', getAllPizzas);
router.get('/:id', getPizzaById);
router.post('/', adminProtect, createPizza);
router.put('/:id', adminProtect, updatePizza);
router.delete('/:id', adminProtect, deletePizza);

module.exports = router;
