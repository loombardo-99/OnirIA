const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const dotenv = require('dotenv');
const cors = require('cors');
const axios = require('axios'); // Usaremos axios para a chamada de imagem

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const GOOGLE_API_KEY = process.env.API_KEY;
const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY);

// --- FUNÇÃO AUXILIAR PARA CHAMADA DIRETA DA API DE IMAGEM ---
async function generateImageDirectly(prompt) {
    const model = 'gemini-2.5-flash-image-preview';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GOOGLE_API_KEY}`;

    const body = {
        contents: [{ parts: [{ text: prompt }] }]
    };

    try {
        const apiResponse = await axios.post(url, body);

        // Procura na resposta da API pela parte que contém a imagem
        const imagePart = apiResponse.data.candidates[0]?.content?.parts.find(p => p.inlineData);

        if (!imagePart) {
            console.error("Nenhuma parte com dados de imagem (inlineData) foi encontrada na resposta da API. Resposta recebida:", JSON.stringify(apiResponse.data, null, 2));
            throw new Error('A API não retornou uma imagem no formato esperado.');
        }

        const { mimeType, data } = imagePart.inlineData;
        return `data:${mimeType};base64,${data}`;

    } catch (error) {
        console.error("Erro na chamada direta da API de imagem:", error.response ? error.response.data : error.message);
        throw new Error('Falha ao gerar imagem diretamente.');
    }
}

// --- ENDPOINTS DA API ---

app.post('/visualize-dream', async (req, res) => {
    try {
        const { description, feeling, palette, style } = req.body;

        const imagePrompt = `
            Você é um especialista em engenharia de prompts para IA de geração de imagem. Sua tarefa é converter a descrição de um sonho em um único e coeso prompt em inglês. Responda APENAS com o prompt final, sem nenhuma explicação, introdução, opções ou formatação. O prompt deve ser uma única string de texto. A cena deve ser baseada em: 
            - Descrição: "${description}"
            - Sentimento: "${feeling}"
            - Paleta de Cores: "${palette}"
            - Estilo: "${style}"
        `;

        const textModel = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        const promptResult = await textModel.generateContent(imagePrompt);
        const detailedPrompt = await promptResult.response.text();

        console.log(`Prompt Detalhado Gerado: ${detailedPrompt}`);

        const dataUrl = await generateImageDirectly(detailedPrompt);
        res.json({ imageUrl: dataUrl });

    } catch (error) {
        console.error('Erro ao visualizar o sonho:', error);
        res.status(500).json({ error: 'Não foi possível visualizar o sonho.' });
    }
});

app.post('/refine-dream', async (req, res) => {
    try {
        const { description, feeling, palette, style, refinement_prompt } = req.body;
        const newDescription = `${description}. ${refinement_prompt}`;

        const imagePrompt = `
            Você é um especialista em engenharia de prompts para IA de geração de imagem. Sua tarefa é converter a descrição de um sonho em um único e coeso prompt em inglês. Responda APENAS com o prompt final, sem nenhuma explicação, introdução, opções ou formatação. O prompt deve ser uma única string de texto. A cena deve ser baseada em: 
            - Descrição: "${newDescription}"
            - Sentimento: "${feeling}"
            - Paleta de Cores: "${palette}"
            - Estilo: "${style}"
        `;

        const textModel = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        const promptResult = await textModel.generateContent(imagePrompt);
        const detailedPrompt = await promptResult.response.text();

        console.log(`Prompt Refinado Gerado: ${detailedPrompt}`);

        const dataUrl = await generateImageDirectly(detailedPrompt);
        res.json({ imageUrl: dataUrl });

    } catch (error) {
        console.error('Erro ao refinar o sonho:', error);
        res.status(500).json({ error: 'Não foi possível refinar o sonho.' });
    }
});

app.post('/interpret-dream', async (req, res) => {
    try {
        const { description } = req.body;
        const oneirosPrompt = `
            **System Prompt:** Você é 'Oneiros', um intérprete de sonhos sábio e empático...
            **Sonho do Usuário:** "${description}"
        `;

        const textModel = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        const result = await textModel.generateContent(oneirosPrompt);
        const interpretation = await result.response.text();

        res.json({ interpretation });

    } catch (error) {
        console.error('Erro ao interpretar o sonho:', error);
        res.status(500).json({ error: 'Não foi possível interpretar o sonho.' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor OnirIA rodando na porta ${PORT}`);
});