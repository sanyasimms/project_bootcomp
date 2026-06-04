const Shipment = require('../models/Shipment');
const { NotFoundError, UnauthorizedError } = require('../utils/errors.util');

/**
 * Gets all shipments for a user with user details populated.
 * @param {string} userId - User ID
 * @returns {Promise<Array>} Array of shipments
 */
const getUserShipments = async (userId) => {
  const shipments = await Shipment.find({ userId }).populate('userId', 'name email role');
  return shipments;
};

/**
 * Gets a single shipment by ID and checks permissions.
 * @param {string} shipmentId - Shipment ID
 * @param {string} reqUserId - Requesting user's ID
 * @param {string} reqUserRole - Requesting user's role
 * @returns {Promise<Object>} Shipment details
 * @throws {NotFoundError} If shipment not found
 * @throws {UnauthorizedError} If user doesn't have access
 */
const getShipmentById = async (shipmentId, reqUserId, reqUserRole) => {
  const shipment = await Shipment.findById(shipmentId);
  if (!shipment) throw new NotFoundError('Not found');
  
  if (shipment.userId.toString() !== reqUserId && reqUserRole !== 'admin') {
    throw new UnauthorizedError('No access to this shipment');
  }
  return shipment;
};

/**
 * Creates a new shipment.
 * @param {Object} data - Shipment details
 * @param {string} userId - User ID creating the shipment
 * @returns {Promise<Object>} Created shipment
 */
const createShipment = async (data, userId) => {
  const trackId = 'SHIP-' + Date.now() + '-' + Math.floor(Math.random() * 100);
  const newShipment = new Shipment({
    ...data,
    trackingId: trackId,
    userId,
    status: data.status || 'pending'
  });
  return await newShipment.save();
};

/**
 * Updates shipment status.
 * @param {string} shipmentId - Shipment ID
 * @param {string} status - New status
 * @param {string} userRole - Requesting user role
 * @returns {Promise<Object>} Updated shipment
 * @throws {UnauthorizedError} If non-admin tries to set delivered
 */
const updateStatus = async (shipmentId, status, userRole) => {
  if (status === 'delivered' && userRole !== 'admin') {
    throw new UnauthorizedError('Admins only can deliver');
  }
  return await Shipment.findByIdAndUpdate(shipmentId, { status }, { new: true });
};

/**
 * Deletes a shipment.
 * @param {string} shipmentId - Shipment ID
 * @param {string} userId - Requesting user ID
 * @param {string} userRole - Requesting user role
 * @returns {Promise<void>}
 * @throws {UnauthorizedError} If unauthorized
 * @throws {NotFoundError} If not found
 */
const deleteShipment = async (shipmentId, userId, userRole) => {
  const shipment = await Shipment.findById(shipmentId);
  if (!shipment) throw new NotFoundError('Not found');

  if (shipment.userId.toString() !== userId && userRole !== 'admin') {
    throw new UnauthorizedError('Unauthorized to delete this shipment');
  }

  await Shipment.findByIdAndDelete(shipmentId);
};

module.exports = { getUserShipments, getShipmentById, createShipment, updateStatus, deleteShipment };
