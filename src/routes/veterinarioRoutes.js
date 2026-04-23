const express = require('express');
const router = express.Router();
const veterinarioController = require('../controllers/veterinarioController');

router.post('/', veterinarioController.create);
router.get('/', veterinarioController.findAll);
router.get('/:id', veterinarioController.findById);
router.put('/:id', veterinarioController.update);
router.delete('/:id', veterinarioController.delete);

module.exports = router;