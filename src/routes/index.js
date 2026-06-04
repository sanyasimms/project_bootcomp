const express = require('express');
const router = express.Router();
const os = require('os');

const authRoutes = require('./auth.routes');
const shipmentRoutes = require('./shipment.routes');

router.use('/', authRoutes);
router.use('/shipments', shipmentRoutes);

router.get('/status', (req, res) => {
    res.json({ os: os.type(), release: os.release() });
});

module.exports = router;
