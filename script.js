document.addEventListener('DOMContentLoaded', () => {
    // --- ELEMENTOS DO DOM ---
    const screens = {
        welcome: document.getElementById('screen-welcome'),
        describe: document.getElementById('screen-describe'),
        sensation: document.getElementById('screen-sensation'),
        loading: document.getElementById('screen-loading'),
        result: document.getElementById('screen-result'),
        rating: document.getElementById('screen-rating'),
        interpretation: document.getElementById('screen-interpretation'),
    };

    const buttons = {
        start: document.getElementById('start-btn'),
        describeNext: document.getElementById('describe-next-btn'),
        visualize: document.getElementById('visualize-btn'),
        resultNext: document.getElementById('result-next-btn'),
        ratingNext: document.getElementById('rating-next-btn'),
        refine: document.getElementById('refine-btn'),
        finish: document.getElementById('finish-btn'),
    };

    const sensationContainers = {
        feeling: document.getElementById('feeling-tags'),
        palette: document.getElementById('palette-tags'),
        style: document.getElementById('style-tags'),
    };

    const ratingStarsContainer = document.querySelector('.rating-stars');
    const ratingStars = ratingStarsContainer.querySelectorAll('.material-icons.star');

    // --- DADOS ---
    const userDream = {};

    const sensationData = {
        feelings: ['Calmaria', 'Ansiedade', 'Maravilhamento', 'Medo', 'Confusão', 'Nostalgia', 'Alegria'],
        palettes: {
            'Frias e Silenciosas': 'linear-gradient(90deg, #6B7A8F, #A4B8D0, #D8E3E7)',
            'Tons Quentes': 'linear-gradient(90deg, #FFC857, #E9724C, #C5283D)',
            'Escuro e Sombrio': 'linear-gradient(90deg, #222222, #444444, #111111)',
            'Neon e Surreal': 'linear-gradient(90deg, #F433FF, #33AFFF, #33FFC4)',
            'Sépia e Antigo': 'linear-gradient(90deg, #704214, #A07A53, #D2B48C)',
        },
        styles: ['Fotográfico', 'Pintura a Óleo', 'Aquarela', 'Anime', 'Arte Abstrata', 'Fantasia'],
    };

    // --- FUNÇÕES ---

    /**
     * Navega para uma tela específica
     * @param {string} screenName - O nome da tela para mostrar
     */
    const navigateTo = (screenName) => {
        Object.values(screens).forEach(screen => screen.classList.remove('active'));
        screens[screenName].classList.add('active');
    };

    /**
     * Popula os cards de sensação (sentimentos, paletas, estilos)
     */
    const populateSensationScreen = () => {
        // Sentimentos
        sensationData.feelings.forEach(feeling => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.textContent = feeling;
            card.dataset.type = 'feeling';
            card.dataset.value = feeling;
            sensationContainers.feeling.appendChild(card);
        });

        // Paletas
        Object.entries(sensationData.palettes).forEach(([name, gradient]) => {
            const card = document.createElement('div');
            card.classList.add('palette-card');
            card.style.background = gradient;
            card.dataset.type = 'palette';
            card.dataset.value = name;
            sensationContainers.palette.appendChild(card);
        });

        // Estilos
        sensationData.styles.forEach(style => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.textContent = style;
            card.dataset.type = 'style';
            card.dataset.value = style;
            sensationContainers.style.appendChild(card);
        });
    };

    /**
     * Lida com a seleção de cards de sensação
     * @param {Event} e - O evento de clique
     */
    const handleSensationSelection = (e) => {
        const card = e.target.closest('.card, .palette-card');
        if (!card) return;

        const type = card.dataset.type;
        const value = card.dataset.value;

        // Remove a seleção anterior do mesmo tipo
        document.querySelectorAll(`[data-type='${type}']`).forEach(c => c.classList.remove('selected'));
        
        // Adiciona a nova seleção
        card.classList.add('selected');
        userDream[type] = value;
    };

    /**
     * Lida com a avaliação por estrelas
     */
    const handleStarRating = (e) => {
        const star = e.target.closest('.star');
        if (!star) return;

        const ratingValue = parseInt(star.dataset.value);
        userDream.rating = ratingValue;

        ratingStars.forEach(s => {
            s.textContent = parseInt(s.dataset.value) <= ratingValue ? 'star' : 'star_border';
            s.classList.toggle('selected', parseInt(s.dataset.value) <= ratingValue);
        });

        buttons.ratingNext.disabled = false;
    };
    
    const handleStarHover = (e) => {
        const star = e.target.closest('.star');
        if (!star) return;
        const ratingValue = parseInt(star.dataset.value);

        ratingStars.forEach(s => {
            s.classList.toggle('hovered', parseInt(s.dataset.value) <= ratingValue);
        });
    };

    // --- EVENT LISTENERS ---
    buttons.start.addEventListener('click', () => navigateTo('describe'));
    buttons.describeNext.addEventListener('click', () => {
        userDream.description = document.getElementById('dream-description').value;
        navigateTo('sensation');
    });
    buttons.visualize.addEventListener('click', () => {
        // Lógica da API virá aqui
        navigateTo('loading');
        // Lógica da API real
        fetch('http://localhost:3000/visualize-dream', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userDream),
        })
        .then(response => response.json())
        .then(data => {
            if (data.imageUrl) {
                document.getElementById('dream-image').src = data.imageUrl;
                navigateTo('result');
            } else {
                throw new Error(data.error || 'A imagem não foi gerada.');
            }
        })
        .catch(error => {
            console.error('Erro na visualização:', error);
            alert('Houve um erro ao gerar a imagem. Tente novamente.');
            navigateTo('sensation'); // Volta para a tela anterior
        });
    });

    buttons.resultNext.addEventListener('click', () => navigateTo('rating'));

    buttons.ratingNext.addEventListener('click', () => {
        navigateTo('loading'); // Mostra o loading para a interpretação
        fetch('http://localhost:3000/interpret-dream', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ description: userDream.description }),
        })
        .then(response => response.json())
        .then(data => {
            if (data.interpretation) {
                document.querySelector('#interpretation-text p').textContent = data.interpretation;
                navigateTo('interpretation');
            } else {
                throw new Error(data.error || 'A interpretação não foi gerada.');
            }
        })
        .catch(error => {
            console.error('Erro na interpretação:', error);
            alert('Houve um erro ao gerar a interpretação. Tente novamente.');
            navigateTo('rating'); // Volta para a tela anterior
        });
    });
    buttons.finish.addEventListener('click', () => navigateTo('welcome'));

    sensationContainers.feeling.addEventListener('click', handleSensationSelection);
    sensationContainers.palette.addEventListener('click', handleSensationSelection);
    sensationContainers.style.addEventListener('click', handleSensationSelection);

    ratingStarsContainer.addEventListener('click', handleStarRating);
    ratingStarsContainer.addEventListener('mouseover', handleStarHover);
    ratingStarsContainer.addEventListener('mouseout', () => {
         ratingStars.forEach(s => s.classList.remove('hovered'));
    });

    buttons.refine.addEventListener('click', () => {
        const refinement_prompt = document.getElementById('refine-prompt').value;
        if (!refinement_prompt) return;

        // Mostra um estado de carregamento sobre a imagem
        const resultScreen = screens.result;
        const loader = document.createElement('div');
        loader.className = 'loader-overlay';
        loader.innerHTML = '<div class="loader"></div>';
        resultScreen.appendChild(loader);

        const payload = {
            ...userDream,
            refinement_prompt: refinement_prompt
        };

        fetch('http://localhost:3000/refine-dream', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        })
        .then(response => response.json())
        .then(data => {
            if (data.imageUrl) {
                document.getElementById('dream-image').src = data.imageUrl;
                // Atualiza a descrição do sonho para incluir o refinamento para futuras edições
                userDream.description += `. ${refinement_prompt}`;
                document.getElementById('refine-prompt').value = ''; // Limpa o campo
            } else {
                throw new Error(data.error || 'A imagem refinada não foi gerada.');
            }
        })
        .catch(error => {
            console.error('Erro no refinamento:', error);
            alert('Houve um erro ao refinar a imagem. Tente novamente.');
        })
        .finally(() => {
            resultScreen.removeChild(loader); // Remove o loader
        });
    });

    // --- INICIALIZAÇÃO ---
    populateSensationScreen();
    navigateTo('welcome');
});
