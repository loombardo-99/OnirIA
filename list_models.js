const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

const GOOGLE_API_KEY = process.env.API_KEY;
if (!GOOGLE_API_KEY) {
    console.error('Chave de API não encontrada. Verifique seu arquivo .env');
    process.exit(1);
}

const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${GOOGLE_API_KEY}`;

async function listModels() {
  try {
    console.log('Buscando modelos disponíveis para sua chave de API...');
    const response = await axios.get(url);
    console.log('--- Modelos Disponíveis ---');
    response.data.models.forEach(model => {
      // Apenas para referência, mostramos os métodos suportados se a informação estiver disponível.
      // O importante é o nome do modelo.
      console.log(`- ${model.name}`);
    });
    console.log('---------------------------');
  } catch (error) {
    console.error('Erro ao buscar os modelos:', error.response ? error.response.data : error.message);
  }
}

listModels();