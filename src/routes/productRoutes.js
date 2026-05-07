const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const { protect, admin } = require('../middlewares/authMiddleware');

// Rutas públicas (cualquiera puede ver los productos)
router.get('/', getProducts);
router.get('/:id', getProductById);

// Rutas protegidas (solo admin puede modificar la base de datos)
router.post('/', protect, admin, createProduct);
router.put('/:id', protect, admin, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);

module.exports = router;