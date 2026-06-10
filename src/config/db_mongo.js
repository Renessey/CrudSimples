const mongoose = require('mongoose');
let mongoServer = null;

const connectDB = async () => {
  try {
    const mongoUri = process.env.NODE_ENV === 'test'
      ? await createTestMongoURI()
      : process.env.MONGO_URI;

    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB conectado com sucesso!');
  } catch (err) {
    console.error('❌ Erro ao conectar no MongoDB:', err.message);
    throw err;
  }
};

const createTestMongoURI = async () => {
  const { MongoMemoryServer } = require('mongodb-memory-server');
  mongoServer = await MongoMemoryServer.create();
  return mongoServer.getUri();
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
    mongoServer = null;
  }
};

module.exports = { connectDB, disconnectDB };
