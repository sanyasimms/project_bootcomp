const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { UnauthorizedError, ConflictError, NotFoundError } = require('../utils/errors.util');

const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

/**
 * Registers a new user.
 * @param {Object} userData - User registration data
 * @returns {Promise<Object>} Created user
 * @throws {ConflictError} If email is already in use
 */
const register = async (userData) => {
  const existing = await User.findOne({ email: userData.email });
  if (existing) {
    throw new ConflictError('Email already in use');
  }
  
  const hashedPassword = await bcrypt.hash(userData.password, 12);
  const newUser = new User({ ...userData, password: hashedPassword });
  return await newUser.save();
};

/**
 * Authenticates a user and returns a signed JWT.
 * @param {string} email - User's email address
 * @param {string} password - Plaintext password to verify
 * @returns {Promise<{user: Object, token: string}>} Authenticated user and JWT
 * @throws {NotFoundError} If no user exists with the given email
 * @throws {UnauthorizedError} If the password does not match
 */
const login = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new NotFoundError('No user found with that email');
  }

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    throw new UnauthorizedError('Invalid credentials');
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    JWT_SECRET,
    { expiresIn: '12h' }
  );

  return { token, user: { name: user.name, email: user.email, role: user.role } };
};

module.exports = { register, login };
