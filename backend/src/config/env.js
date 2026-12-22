const dotenv = require('dotenv');
dotenv.config();

const env = {
  PORT: process.env.PORT || 3000,
  MONGODB_URI:
    process.env.MONGODB_URI ||
    process.env.MONGO_URI ||
    'mongodb://127.0.0.1:27017/mindmingle',
  JWT_SECRET: process.env.JWT_SECRET || 'super_secret_jwt_key_mindmingle_2026_dev',
  NODE_ENV: process.env.NODE_ENV || 'development'
};

module.exports = env;