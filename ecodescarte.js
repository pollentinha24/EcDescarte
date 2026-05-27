const quizData = [
    {
        question: "Qual é o percentual de lixo eletrônico corretamente descartado no Brasil?",
        options: [
            { text: "3%", correct: true },
            { text: "15%", correct: false },
            { text: "30%", correct: false },
            { text: "50%", correct: false }
        ]
    },
    {
        question: "Qual metal pesado é frequentemente encontrado em eletrônicos?",
        options: [
            { text: "Ouro", correct: false },
            { text: "Mercúrio", correct: true },
            { text: "Alumínio", correct: false },
            { text: "Ferro", correct: false }
        ]
    },
    {
        question: "Quantas toneladas de lixo eletrônico o Brasil gera anualmente?",
        options: [
            { text: "500 mil toneladas", correct: false },
            { text: "1 milhão de toneladas", correct: false },
            { text: "2,4 milhões de toneladas", correct: true },
            { text: "5 milhões de toneladas", correct: false }
        ]
    },
    {
        question: "Em qual posição o Brasil está em geração de lixo eletrônico no mundo?",
        options: [
            { text: "1º lugar", correct: false },
            { text: "3º lugar", correct: false },
            { text: "5º lugar", correct: true },
            { text: "10º lugar", correct: false }
        ]
    },
    {
        question: "Qual é a meta de coleta de lixo eletrônico para 2025 no Brasil?",
        options: [
            { text: "5%", correct: false },
            { text: "10%", correct: false },
            { text: "17%", correct: true },
            { text: "25%", correct: false }
        ]
    },
    {
        question: "Qual desses materiais NÃO pode ser recuperado do lixo eletrônico?",
        options: [
            { text: "Cobre", correct: false },
            { text: "Ouro", correct: false },
            { text: "Plástico", correct: false },
            { text: "Nenhum - todos podem ser recuperados", correct: true }
        ]
    },
    {
        question: "Quantos pontos de entrega voluntária existem no Brasil?",
        options: [
            { text: "1.000+", correct: false },
            { text: "3.000+", correct: false },
            { text: "6.250+", correct: true },
            { text: "10.000+", correct: false }
        ]
    },
    {
        question: "Qual é o principal impacto ambiental do lixo eletrônico?",
        options: [
            { text: "Apenas visual", correct: false },
            { text: "Contaminação de solo e água com metais pesados", correct: true },
            { text: "Aumento de temperatura", correct: false },
            { text: "Redução de oxigênio", correct: false }
        ]
    }
];

// ===== VARIÁVEIS GLOBAIS =====
let currentQuestion = 0;
let score = 0;
let userAnswers = [];

// ===== INICIALIZAÇÃO DO QUIZ =====
function initQuiz() {
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    displayQuestion();
}

// ===== EXIBIR PERGUNTA =====
function displayQuestion() {
    const quizContent = document.getElementById('quiz-content');
    const quizResult = document.getElementById('quiz-result');
    
    if (currentQuestion < quizData.length) {
        quizResult.style.display = 'none';
        const question = quizData[currentQuestion];
        
        let optionsHTML = '';
        question.options.forEach((option, index) => {
            optionsHTML += `
                <div class="quiz-option">
                    <input type="radio" id="option${index}" name="answer" value="${index}">
                    <label for="option${index}">${option.text}</label>
                </div>
            `;
        });
        
        quizContent.innerHTML = `
            <div class="quiz-question">
                <h3>Pergunta ${currentQuestion + 1} de ${quizData.length}</h3>
                <p style="margin-bottom: 1.5rem; font-size: 1.1rem; color: #333;">${question.question}</p>
                <div class="quiz-options">
                    ${optionsHTML}
                </div>
                <button class="quiz-button" onclick="nextQuestion()">
                    ${currentQuestion === quizData.length - 1 ? 'Finalizar Quiz' : 'Próxima Pergunta'}
                </button>
            </div>
        `;
    } else {
        showResults();
    }
}

// ===== PRÓXIMA PERGUNTA =====
function nextQuestion() {
    const selectedOption = document.querySelector('input[name="answer"]:checked');
    
    if (!selectedOption) {
        alert('Por favor, selecione uma opção!');
        return;
    }
    
    const answerIndex = parseInt(selectedOption.value);
    const isCorrect = quizData[currentQuestion].options[answerIndex].correct;
    
    userAnswers.push({
        question: quizData[currentQuestion].question,
        selected: quizData[currentQuestion].options[answerIndex].text,
        correct: isCorrect
    });
    
    if (isCorrect) {
        score++;
    }
    
    currentQuestion++;
    displayQuestion();
}

// ===== MOSTRAR RESULTADOS =====
function showResults() {
    const quizContent = document.getElementById('quiz-content');
    const quizResult = document.getElementById('quiz-result');
    const resultText = document.getElementById('result-text');
    
    quizContent.style.display = 'none';
    quizResult.style.display = 'block';
    
    const percentage = Math.round((score / quizData.length) * 100);
    let message = '';
    
    if (percentage === 100) {
        message = `🏆 Parabéns! Você acertou TODAS as questões! Você é um especialista em lixo eletrônico!`;
    } else if (percentage >= 80) {
        message = `🌟 Excelente! Você acertou ${score} de ${quizData.length} questões (${percentage}%). Você tem ótimo conhecimento sobre o tema!`;
    } else if (percentage >= 60) {
        message = `👍 Bom trabalho! Você acertou ${score} de ${quizData.length} questões (${percentage}%). Continue aprendendo sobre sustentabilidade!`;
    } else if (percentage >= 40) {
        message = `📚 Você acertou ${score} de ${quizData.length} questões (${percentage}%). Recomendamos ler mais sobre lixo eletrônico!`;
    } else {
        message = `💡 Você acertou ${score} de ${quizData.length} questões (${percentage}%). Visite nossa seção de informações para aprender mais!`;
    }
    
    resultText.innerHTML = `
        <p style="font-size: 1.3rem; margin-bottom: 1rem;">${message}</p>
        <p style="font-size: 1rem; color: #666;">Sua pontuação: <strong>${score}/${quizData.length}</strong></p>
    `;
}

// ===== REINICIAR QUIZ =====
function restartQuiz() {
    document.getElementById('quiz-content').style.display = 'block';
    document.getElementById('quiz-result').style.display = 'none';
    initQuiz();
}

// ===== INICIALIZAR GRÁFICOS =====
function initCharts() {
    // Gráfico de Composição do Lixo Eletrônico
    const compositionCtx = document.getElementById('compositionChart');
    if (compositionCtx) {
        new Chart(compositionCtx, {
            type: 'doughnut',
            data: {
                labels: ['Metais', 'Plástico', 'Vidro', 'Cerâmica', 'Outros'],
                datasets: [{
                    data: [35, 25, 20, 15, 5],
                    backgroundColor: [
                        '#006B3F',
                        '#00A651',
                        '#FFD700',
                        '#FF6B6B',
                        '#4ECDC4'
                    ],
                    borderColor: '#fff',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            font: { size: 12 },
                            padding: 15
                        }
                    }
                }
            }
        });
    }

    // Gráfico de Metais Presentes
    const metalsCtx = document.getElementById('metalsChart');
    if (metalsCtx) {
        new Chart(metalsCtx, {
            type: 'bar',
            data: {
                labels: ['Cobre', 'Ouro', 'Prata', 'Chumbo', 'Mercúrio', 'Cádmio'],
                datasets: [{
                    label: 'Quantidade Relativa (%)',
                    data: [45, 8, 6, 15, 12, 14],
                    backgroundColor: [
                        '#B87333',
                        '#FFD700',
                        '#C0C0C0',
                        '#808080',
                        '#C0C0C0',
                        '#CD7F32'
                    ],
                    borderColor: '#006B3F',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                indexAxis: 'y',
                plugins: {
                    legend: {
                        display: true,
                        labels: {
                            font: { size: 12 }
                        }
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        max: 50
                    }
                }
            }
        });
    }
}

// ===== INICIALIZAR MAPA =====
function initMap() {
    // Coordenadas de Francisco Beltrão, PR
    const franciscoBeltrao = { lat: -26.0709, lng: -53.0600 };
    
    // Pontos de coleta (coordenadas aproximadas)
    const collectionPoints = [
        {
            name: 'Secretaria de Meio Ambiente',
            lat: -26.0715,
            lng: -53.0595,
            address: 'R. Octaviano Teixeira dos Santos, 1000'
        },
        {
            name: 'Calçadão Central',
            lat: -26.0720,
            lng: -53.0605,
            address: 'Centro de Francisco Beltrão'
        },
        {
            name: 'UNIPAR - Francisco Beltrão',
            lat: -26.0800,
            lng: -53.0500,
            address: 'Campus UNIPAR'
        }
    ];

    // Criar mapa
    const map = new google.maps.Map(document.getElementById('map'), {
        zoom: 14,
        center: franciscoBeltrao,
        styles: [
            {
                featureType: 'water',
                elementType: 'geometry',
                stylers: [{ color: '#e9e9e9' }, { lightness: 17 }]
            },
            {
                featureType: 'landscape',
                elementType: 'geometry',
                stylers: [{ color: '#f3f3f3' }, { lightness: 20 }]
            }
        ]
    });

    // Adicionar marcadores
    collectionPoints.forEach((point, index) => {
        const marker = new google.maps.Marker({
            position: { lat: point.lat, lng: point.lng },
            map: map,
            title: point.name,
            icon: 'http://maps.google.com/mapfiles/ms/icons/green-dot.png'
        });

        // Info window
        const infoWindow = new google.maps.InfoWindow({
            content: `
                <div style="color: #333; font-family: Arial; font-size: 12px;">
                    <strong style="color: #006B3F;">${point.name}</strong><br>
                    ${point.address}
                </div>
            `
        });

        marker.addListener('click', () => {
            infoWindow.open(map, marker);
        });
    });
}

// ===== SMOOTH SCROLL PARA LINKS DE NAVEGAÇÃO =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== INICIALIZAÇÃO QUANDO O DOM ESTIVER PRONTO =====
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar Quiz
    initQuiz();
    
    // Inicializar Gráficos
    initCharts();
    
    // Inicializar Mapa (se a API estiver disponível)
    if (typeof google !== 'undefined' && google.maps) {
        initMap();
    } else {
        // Fallback se a API do Google Maps não estiver disponível
        console.log('Google Maps API não carregada. O mapa não será exibido.');
        const mapElement = document.getElementById('map');
        if (mapElement) {
            mapElement.innerHTML = '<p style="padding: 2rem; text-align: center; color: #666;">Mapa não disponível no momento. Por favor, visite a Secretaria de Meio Ambiente para mais informações.</p>';
        }
    }
    
    // Adicionar efeito de scroll na header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.2)';
        } else {
            header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }
    });
});

// ===== FUNÇÃO AUXILIAR: DETECTAR DISPOSITIVO MÓVEL =====
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// ===== OTIMIZAÇÕES PARA MOBILE =====
if (isMobileDevice()) {
    document.addEventListener('DOMContentLoaded', function() {
        // Ajustar tamanho de fonte em mobile
        const html = document.documentElement;
        html.style.fontSize = '14px';
    });
}

// ===== FUNÇÃO PARA COMPARTILHAMENTO =====
function shareResult() {
    const percentage = Math.round((score / quizData.length) * 100);
    const text = `Eu acertei ${score} de ${quizData.length} questões (${percentage}%) no Quiz do EcoDescarte! Teste seus conhecimentos sobre lixo eletrônico em: [URL do site]`;
    
    if (navigator.share) {
        navigator.share({
            title: 'EcoDescarte - Quiz',
            text: text
        }).catch(err => console.log('Erro ao compartilhar:', err));
    } else {
        alert('Resultado: ' + text);
    }
}

// ===== ANALYTICS E TRACKING BÁSICO =====
function trackEvent(eventName, eventData) {
    console.log('Evento:', eventName, eventData);
    // Aqui você pode integrar com Google Analytics ou outro serviço
}

// Rastrear quando o usuário completa o quiz
document.addEventListener('DOMContentLoaded', function() {
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.addedNodes.length) {
                const quizResult = document.getElementById('quiz-result');
                if (quizResult && quizResult.style.display !== 'none') {
                    trackEvent('quiz_completed', { score: score, total: quizData.length });
                }
            }
        });
    });

    observer.observe(document.getElementById('quiz-container'), { childList: true });
});