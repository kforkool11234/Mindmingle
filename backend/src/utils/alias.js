const crypto = require('crypto');
const env = require('../config/env');

// Stable per-user pseudonym; HMAC with the server secret keeps it unlinkable to the user id.
const aliasForUser = (userId) =>
  `Anonymous_${crypto.createHmac('sha256', env.JWT_SECRET).update(String(userId)).digest('hex').slice(0, 6)}`;

module.exports = { aliasForUser };
