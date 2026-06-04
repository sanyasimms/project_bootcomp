const express = require('express');
const router = express.Router();
const shipmentController = require('../controllers/shipment.controller');
const validate = require('../middlewares/validate.middleware');
const { createShipmentSchema, updateStatusSchema } = require('../validators/shipment.validator');
const requireAuth = require('../middlewares/auth.middleware');

router.use(requireAuth);

router.get('/', shipmentController.getShipments);
router.get('/:id', shipmentController.getShipmentById);
router.post('/', validate(createShipmentSchema), shipmentController.createShipment);
router.patch('/:id/status', validate(updateStatusSchema), shipmentController.updateStatus);
router.delete('/:id', shipmentController.deleteShipment);

module.exports = router;
