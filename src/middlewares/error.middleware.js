const { AppError } = require('../utils/errors.util');

const errorHandler = (err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: err.message });
  }
  
  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: err.message });
  }
  
  console.error('Unhandled Error:', err);
  res.status(500).json({ error: 'Internal Server Error' });
};

module.exports = errorHandler;
