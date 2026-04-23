const express = require('express');
const router = express.Router();
const petController = require('../controllers/petController');

router.post('/', petController.create);
router.get('/', petController.findAll);
router.get('/:id', petController.findById);
router.put('/:id', petController.update);
router.delete('/:id', petController.delete);

module.exports = router;