const express = require('express');
const router = express.Router();
const productController = require('../controllers/products'); 


router.get('/', productController.getAllProducts); 
router.get('/:pid', productController.getById);
router.post('/', productController.postNew);
router.put('/:pid', productController.updateById);
router.delete('/:pid', productController.deleteById);

module.exports = router;