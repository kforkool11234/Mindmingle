// Runs the API against a throwaway in-memory MongoDB (no local install needed).
// Data is lost when the process stops. Usage: npm run dev:memory
const { MongoMemoryServer } = require('mongodb-memory-server');

(async () => {
  const mongod = await MongoMemoryServer.create();
  process.env.MONGODB_URI = mongod.getUri('mindmingle');
  console.log(`In-memory MongoDB at ${process.env.MONGODB_URI}`);
  await require('../src/server')();
  const stop = async () => {
    await mongod.stop();
    process.exit(0);
  };
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
})();
