document.addEventListener('DOMContentLoaded', () => {
    // 1. Inicia Contagem
    startCountdown();

    const openBtn = document.getElementById('open-btn');
    const introScreen = document.getElementById('intro-screen');
    const galleryScreen = document.getElementById('gallery-screen');

    // 2. Botão de Abrir
    openBtn.addEventListener('click', () => {
        // Dispara efeitos
        triggerFallingEffects();

        // Remove a animação de pulso para feedback imediato
        openBtn.classList.remove('pulse-animation');

        // Transição
        introScreen.style.opacity = '0';
        setTimeout(() => {
            introScreen.classList.remove('active');
            introScreen.classList.add('hidden');
            galleryScreen.classList.remove('hidden');
            setTimeout(() => { galleryScreen.classList.add('active'); }, 50);
        }, 800);
    });

    // 3. Ativa Gestos de Touch (Swipe)
    setupTouchGestures();
});

/* CONTAGEM */
function startCountdown() {
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    function updateTimer() {
        const now = new Date();
        const currentYear = now.getFullYear();
        let christmasDate = new Date(`December 25, ${currentYear} 00:00:00`);
        if (now > christmasDate) { christmasDate = new Date(`December 25, ${currentYear + 1} 00:00:00`); }
        const diff = christmasDate - now;
        daysEl.innerText = Math.floor(diff / 1000 / 60 / 60 / 24).toString().padStart(2, '0');
        hoursEl.innerText = Math.floor((diff / 1000 / 60 / 60) % 24).toString().padStart(2, '0');
        minutesEl.innerText = Math.floor((diff / 1000 / 60) % 60).toString().padStart(2, '0');
        secondsEl.innerText = Math.floor((diff / 1000) % 60).toString().padStart(2, '0');
    }
    updateTimer(); setInterval(updateTimer, 1000);
}

/* CARROSSEL */
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(n) {
    if (n >= slides.length) slideIndex = 0;
    if (n < 0) slideIndex = slides.length - 1;
    slides.forEach(slide => slide.classList.remove('active'));
    slides[slideIndex].classList.add('active');
}
function moveSlide(n) { showSlide(slideIndex += n); }

/* FUNÇÃO DE SWIPE (TOUCH) */
function setupTouchGestures() {
    const carousel = document.querySelector('.carousel-container');
    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, {passive: true});

    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, {passive: true});

    function handleSwipe() {
        if (touchEndX < touchStartX - 50) moveSlide(1); // Deslizou p/ esquerda -> Próximo
        if (touchEndX > touchStartX + 50) moveSlide(-1); // Deslizou p/ direita -> Anterior
    }
}

/* MODAL */
const modal = document.getElementById('image-modal');
const modalImg = document.getElementById('modal-img');
function openModal(element) { modal.style.display = "block"; modalImg.src = element.src; }
function closeModal() { modal.style.display = "none"; }
document.addEventListener('keydown', (e) => { if (e.key === "Escape") closeModal(); });

/* EFEITOS */
function triggerFallingEffects() {
    const body = document.body; const countSnow = 50; const countGifts = 15;
    function createParticle(type) {
        const particle = document.createElement('div');
        particle.classList.add('falling-item');
        if (type === 'snow') {
            particle.classList.add('snowflake');
            const size = Math.random() * 7 + 5;
            particle.style.width = `${size}px`; particle.style.height = `${size}px`;
        } else {
            particle.classList.add('falling-gift');
            particle.innerHTML = '🎁';
            particle.style.fontSize = `${Math.random() * 15 + 20}px`;
        }
        particle.style.left = `${Math.random() * 100}vw`;
        const duration = Math.random() * 5 + 3;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${Math.random() * 2}s`;
        body.appendChild(particle);
        setTimeout(() => { particle.remove(); }, duration * 1000 + 2000);
    }
    for (let i = 0; i < countSnow; i++) createParticle('snow');
    for (let i = 0; i < countGifts; i++) createParticle('gift');
}