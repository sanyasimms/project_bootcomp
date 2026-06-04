const shipmentService = require('../services/shipment.service');

/**
 * Controller for getting user shipments
 * @param {Object} req - Express request
 * @param {Object} res - Express response
 * @param {Function} next - Next middleware
 */
const getShipments = async (req, res, next) => {
  try {
    const shipments = await shipmentService.getUserShipments(req.userId);
    res.json({ status: 'success', results: shipments.length, data: shipments });
  } catch (err) {
    next(err);
  }
};

/**
 * Controller for getting a shipment by id
 * @param {Object} req - Express request
 * @param {Object} res - Express response
 * @param {Function} next - Next middleware
 */
const getShipmentById = async (req, res, next) => {
  try {
    const shipment = await shipmentService.getShipmentById(req.params.id, req.userId, req.userRole);
    res.json(shipment);
  } catch (err) {
    next(err);
  }
};

/**
 * Controller for creating a shipment
 * @param {Object} req - Express request
 * @param {Object} res - Express response
 * @param {Function} next - Next middleware
 */
const createShipment = async (req, res, next) => {
  try {
    const shipment = await shipmentService.createShipment(req.body, req.userId);
    res.status(201).json(shipment);
  } catch (err) {
    next(err);
  }
};

/**
 * Controller for updating shipment status
 * @param {Object} req - Express request
 * @param {Object} res - Express response
 * @param {Function} next - Next middleware
 */
const updateStatus = async (req, res, next) => {
  try {
    const doc = await shipmentService.updateStatus(req.params.id, req.body.status, req.userRole);
    res.json(doc);
  } catch (err) {
    next(err);
  }
};

/**
 * Controller for deleting a shipment
 * @param {Object} req - Express request
 * @param {Object} res - Express response
 * @param {Function} next - Next middleware
 */
const deleteShipment = async (req, res, next) => {
  try {
    await shipmentService.deleteShipment(req.params.id, req.userId, req.userRole);
    res.json({ message: 'Deleted ' + req.params.id });
  } catch (err) {
    next(err);
  }
};

module.exports = { getShipments, getShipmentById, createShipment, updateStatus, deleteShipment };
