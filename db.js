
require('dotenv').config();
const mongoose = require('mongoose');

async function conectarBanco() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('Defina MONGODB_URI no arquivo .env.');
  }

  await mongoose.connect(uri);
}

async function fecharBanco() {
  await mongoose.disconnect();
}

module.exports = { conectarBanco, fecharBanco };