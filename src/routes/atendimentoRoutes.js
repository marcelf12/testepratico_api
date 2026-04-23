const express = require('express');
const router = express.Router();
const atendimentoController = require('../controllers/atendimentoController');

router.post('/', atendimentoController.create);
router.get('/', atendimentoController.findAll);
router.get('/:id', atendimentoController.findById);
router.put('/:id', atendimentoController.update);
router.delete('/:id', atendimentoController.delete);

module.exports = router;