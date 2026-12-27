const express = require('express');
const controller = require('../controllers/products.controller');
const { validateProduct } = require('../models/products.model');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');

const router = express.Router();

router
  .route('/')
  .get(controller.listProducts)
  .post(validate(validateProduct), controller.createProduct)
  .all(methodNotAllowed('GET, POST'));

router
  .route('/:id')
  .get(controller.getProduct)
  .put(validate(validateProduct), controller.replaceProduct)
  .patch(validate(validateProduct, { partial: true }), controller.patchProduct)
  .delete(controller.deleteProduct)
  .all(methodNotAllowed('GET, PUT, PATCH, DELETE'));

module.exports = router;
