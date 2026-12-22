const mongoose = require('mongoose');

// Rejects malformed ids early so controllers never see a CastError.
const validateObjectId = (param = 'id') => (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params[param])) {
    return res.status(400).json({ error: 'Validation failed', details: [`Invalid ${param}`] });
  }
  next();
};

module.exports = validateObjectId;
