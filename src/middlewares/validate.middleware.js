/**
 * Middleware to validate request body using Joi schema.
 * @param {import('joi').ObjectSchema} schema - The Joi schema
 * @returns {Function} Express middleware definition
 */
const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
  if (error) {
    return res.status(422).json({
      error: 'Validation failed',
      details: error.details.map(x => x.message)
    });
  }
  req.body = value;
  next();
};

module.exports = validate;
