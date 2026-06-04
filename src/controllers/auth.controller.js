const authService = require('../services/auth.service');
const User = require('../models/User');

/**
 * Controller for user registration
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @param {Function} next - Next middleware
 */
const register = async (req, res, next) => {
  try {
    const user = await authService.register(req.body);
    res.status(201).json({ success: true, message: 'Account created!', user });
  } catch (err) {
    next(err);
  }
};

/**
 * Controller for user login
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @param {Function} next - Next middleware
 */
const login = async (req, res, next) => {
  try {
    const data = await authService.login(req.body.email, req.body.password);
    res.json({ msg: 'Login OK', ...data });
  } catch (err) {
    next(err);
  }
};

/**
 * Controller to get user profile
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @param {Function} next - Next middleware
 */
const profile = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    res.json(user);
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, profile };
