let player; // Variável global para o player do YouTube

// *** AJUSTE FINAL: A música começará no segundo 3 ***
const START_TIME_SECONDS = 3; 
// ***************************************************

// Função chamada automaticamente pelo YouTube IFrame API
function onYouTubeIframeAPIReady() {
    const videoId = document.getElementById('player').getAttribute('data-video-id');
    
    // Cria o player
    player = new YT.Player('player', {
        height: '0',
        width: '0',
        videoId: videoId,
        playerVars: {
            'autoplay': 0, // Inicia desativado (depende do clique)
            'controls': 0,
            'loop': 1,
            'playlist': videoId // Garante que o loop funcione
        },
        events: {
            'onReady': onPlayerReady 
        }
    });
}

function onPlayerReady(event) {
    // O player está pronto.
    console.log("YouTube Player pronto.");
}

// Lógica do Carrossel Automático
document.addEventListener('DOMContentLoaded', () => {
    const startButton = document.getElementById('startButton');
    const landingPage = document.getElementById('landing-page');
    const mainContent = document.getElementById('main-content');
    const items = document.querySelectorAll('.carousel-item');
    let currentIndex = 0;

    // Função para iniciar o carrossel
    function startCarousel() {
        setInterval(() => {
            items[currentIndex].classList.remove('active');
            currentIndex = (currentIndex + 1) % items.length;
            items[currentIndex].classList.add('active');
        }, 5000); // Muda a foto a cada 5 segundos
    }
    
    // Lógica para a transição (Landing Page para Main Content)
    startButton.addEventListener('click', () => {
        // 1. Inicia a música no ponto definido
        if (player) {
             player.setVolume(100); 
             // O comando seekTo move o vídeo para o tempo definido antes de tocar
             player.seekTo(START_TIME_SECONDS, true);
             player.playVideo();
        }

        // 2. Esconde a Landing Page
        landingPage.classList.add('hidden');

        // 3. Mostra o Conteúdo Principal
        mainContent.classList.remove('hidden');

        // 4. Inicia o carrossel de fotos
        startCarousel();
        
        // 5. Garante que a primeira foto do carrossel seja exibida
        if (items.length > 0) {
            items[0].classList.add('active');
        }
    });
});