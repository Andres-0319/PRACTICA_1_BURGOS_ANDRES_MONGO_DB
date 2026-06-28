const express = require('express');
const router = express.Router();
const gasto = require('../controllers/gastos.controllers');

router.get('/', gasto.getGastos);
router.post('/', gasto.addGasto);

router.get('/:id', gasto.getGasto);
router.put('/:id', gasto.editGasto);
router.delete('/:id', gasto.deleteGasto);

router.get('/tipo/:tipo', gasto.getGastosPorTipo);

module.exports = router;