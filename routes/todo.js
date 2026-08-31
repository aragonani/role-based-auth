const express = require('express');
const router = express.Router();
const {
    getAllProducts,
    getProductDetail,
    createProduct,
    renderEditForm,
    updateProduct,
    deleteProduct
} = require('../controller/todo');
const { requireAuth, restrictTo } = require('../middleware/checkAuth');

// Public routes
router.get('/', getAllProducts);
router.get('/:id', getProductDetail);

// Protected routes (Admin only)
router.post('/', requireAuth, restrictTo(['admin']), createProduct);
router.get('/:id/edit', requireAuth, restrictTo(['admin']), renderEditForm);
router.post('/:id/update', requireAuth, restrictTo(['admin']), updateProduct);
router.post('/:id/delete', requireAuth, restrictTo(['admin']), deleteProduct);

module.exports = router;