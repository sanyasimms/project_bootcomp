const jwt = require('jsonwebtoken');
const { UnauthorizedError } = require('../utils/errors.util');

const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

/**
 * Validates JWT token and attaches user info to req.
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @param {Function} next - Next middleware
 * @throws {UnauthorizedError} If missing or invalid token
 */
const requireAuth = (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token) return next(new UnauthorizedError('Missing token'));

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return next(new UnauthorizedError('Invalid token'));
    req.userId = decoded.id;
    req.userRole = decoded.role;
    next();
  });
};

module.exports = requireAuth;
