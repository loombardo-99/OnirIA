# OnirIA - Seus Sonhos, Visualizados

> Um projeto criado para o desafio "Go Bananas" da Google, explorando o poder de IAs generativas para transformar a imaginação em arte.

<!-- Adicione aqui um screenshot ou GIF do OnirIA em ação! -->
<!-- <img src="./demo.gif" alt="Demonstração do OnirIA"> -->

OnirIA é uma aplicação web que serve como uma interface para o subconsciente. Ela permite que usuários descrevam seus sonhos através de texto e, em segundos, visualizem esses sonhos como obras de arte únicas e evocativas. Mais do que um simples gerador de imagens, o OnirIA permite um diálogo contínuo com a sua imaginação, onde é possível refinar a visão e receber interpretações simbólicas sobre o que foi sonhado.

---

## ✨ Funcionalidades Principais

*   **Visualização de Sonhos:** Converte descrições textuais, sentimentos, paletas de cores e estilos em uma imagem gerada por IA.
*   **Refinamento Inteligente:** Permite que o usuário "continue o sonho", adicionando novas instruções para gerar visões atualizadas da imagem, criando uma conversa visual iterativa.
*   **Intérprete de Sonhos (Agente Oneiros):** Um segundo agente de IA, com persona de um analista simbólico, oferece interpretações poéticas e arquetípicas sobre os elementos do sonho do usuário.
*   **Engenharia de Prompt Dinâmica:** Utiliza um sistema de duas etapas, onde um modelo de linguagem primeiro constrói um prompt superdetalhado, que é então enviado ao modelo de imagem para garantir resultados de alta qualidade.
*   **Interface Intuitiva:** Uma jornada de usuário limpa e guiada, construída com os princípios de Material Design para uma experiência fluida e agradável.

---

## 🛠️ Como Funciona

O OnirIA utiliza uma arquitetura com dois agentes de IA distintos trabalhando em harmonia:

1.  **O Arquiteto do Prompt (`gemini-1.5-flash`):** Este modelo de linguagem recebe a descrição do sonho e os modificadores (sentimento, cor, estilo) e os transforma em um prompt em inglês, detalhado e cinematográfico, otimizado para a IA de imagem.
2.  **O Artista Visual (`gemini-2.5-flash-image-preview`):** Este modelo de imagem recebe o prompt detalhado e gera a obra de arte visual. As chamadas para este modelo são feitas diretamente via API REST para garantir a máxima compatibilidade.
3.  **O Intérprete (`gemini-1.5-flash`):** O mesmo modelo de texto assume a persona de "Oneiros" para analisar a descrição original do sonho e fornecer insights.

---

## 🚀 Tecnologias Utilizadas

*   **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
*   **Backend:** Node.js, Express.js
*   **APIs & Bibliotecas:**
    *   Google Generative AI (Gemini)
    *   Axios
    *   Dotenv
    *   CORS

---

## ⚙️ Como Executar o Projeto Localmente

Siga os passos abaixo para rodar o OnirIA na sua máquina.

**Pré-requisitos:**
*   [Node.js](https://nodejs.org/) instalado.
*   Uma chave de API do Google AI Studio.

**1. Clonar o Repositório**
```bash
git clone https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
cd oniria
```

**2. Configurar a Chave de API**
*   Renomeie o arquivo `.env.example` para `.env`.
*   Abra o arquivo `.env` e cole sua chave de API no lugar de `SUA_API_KEY_AQUI`.

**3. Instalar as Dependências**
```bash
npm install
```

**4. Iniciar o Servidor**
```bash
npm start
```
O terminal deve exibir a mensagem `Servidor OnirIA rodando na porta 3000`.

**5. Abrir a Aplicação**
*   Abra o arquivo `index.html` no seu navegador de preferência.

---

## 🖼️ Demonstração

<!-- Adicione aqui um GIF ou vídeo demonstrando o fluxo completo do aplicativo! -->

