const express = require('express');
const router = express.Router();
const multer = require('multer');
const storage = multer.memoryStorage();
const upload = multer({ storage });
const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    generateDescription,
    generateDetailsFromImage,
    semanticSearch
} = require('../controllers/productController');

router.get('/search/semantic', semanticSearch);

router.post('/generate-description', generateDescription);
router.route('/generate-details-from-image')
    .post(upload.single('image'),generateDetailsFromImage);

router.route('/')
    .get(getProducts)
    .post(createProduct);

router.route('/:id')
    .get(getProductById)
    .put(updateProduct)
    .delete(deleteProduct);

//router.post('/generate-description', generateDescription);

module.exports = router;
