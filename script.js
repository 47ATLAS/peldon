// Fondo animado con estrellas
document.addEventListener('DOMContentLoaded', () => {
    const starfield = document.getElementById('starfield');
    const emojiStars = ['⭐', '🌟', '✨', '💫', '☄️'];

    function createStar() {
        const star = document.createElement('div');
        star.classList.add('star');

        // Seleccionar emoji aleatorio
        const randomEmoji = emojiStars[Math.floor(Math.random() * emojiStars.length)];
        star.textContent = randomEmoji;

        // Posición horizontal aleatoria
        const posX = Math.random() * 100;
        star.style.left = `${posX}%`;

        // Tamaño aleatorio
        const size = 0.5 + Math.random() * 1.5;
        star.style.fontSize = `${size}rem`;

        // Velocidad de caída aleatoria
        const duration = 3 + Math.random() * 7;
        star.style.animationDuration = `${duration}s`;

        // Rotación aleatoria
        const rotation = Math.random() * 360;
        star.style.transform = `rotate(${rotation}deg)`;

        starfield.appendChild(star);

        // Eliminar la estrella después de que termine la animación
        setTimeout(() => {
            star.remove();
        }, duration * 1000);
    }

    // Crear estrellas cada 150ms
    setInterval(createStar, 150);

    // Carta interactiva
    const scroll = document.getElementById('scroll');
    let isUnrolled = false;

    if (scroll) {
        scroll.addEventListener('click', () => {
            scroll.classList.toggle('unrolled');
            isUnrolled = !isUnrolled;
        });
    }

    // Efecto de brillo en el botón de aceptar
    const acceptBtn = document.getElementById('acceptBtn');
    if (acceptBtn) {
        acceptBtn.addEventListener('click', () => {
            acceptBtn.innerHTML = '<i class="fas fa-check-circle"></i> ¡Gracias por aceptar!';
            acceptBtn.style.background = 'linear-gradient(45deg, #4caf50, #81c784)';
            acceptBtn.disabled = true;

            // Mostrar mensaje de confirmación
            setTimeout(() => {
                alert('¡Tu aceptación significa mucho para mí! ❤️');
            }, 500);
        });
    }

    // Simulación de juego simple
    const gameCanvas = document.getElementById('gameCanvas');
    const startGameBtn = document.getElementById('startGameBtn');
    let gameActive = false;
    let score = 0;

    if (startGameBtn) {
        startGameBtn.addEventListener('click', () => {
            if (!gameActive) {
                startGame();
            }
        });
    }

    function startGame() {
        gameActive = true;
        score = 0;
        gameCanvas.innerHTML = '';
        gameCanvas.style.cursor = 'pointer';

        // Crear marcador
        const scoreDisplay = document.createElement('div');
        scoreDisplay.className = 'score-board';
        scoreDisplay.id = 'scoreDisplay';
        scoreDisplay.textContent = 'Puntos: 0';
        gameCanvas.appendChild(scoreDisplay);

        // Evento de clic para atrapar estrellas
        gameCanvas.addEventListener('click', catchStar);

        // Generar estrellas fugaces
        createFallingStar();
    }

    function createFallingStar() {
        if (!gameActive) return;

        const star = document.createElement('div');
        star.textContent = '⭐';
        star.className = 'falling-star';
        star.style.fontSize = '1.8rem';
        star.style.top = '0';
        star.style.left = `${Math.random() * 90 + 5}%`;
        star.style.zIndex = '10';

        gameCanvas.appendChild(star);

        // Animación de caída
        const duration = 2000 + Math.random() * 3000;
        star.style.transition = `top ${duration / 1000}s linear, transform ${duration / 1000}s linear`;
        star.style.transform = 'translateY(0) rotate(0deg)';

        // Forzar reflow para que la transición funcione
        star.offsetHeight;

        star.style.top = '100%';
        star.style.transform = `rotate(${Math.random() * 720}deg)`;

        // Eliminar estrella después de caer
        setTimeout(() => {
            if (star.parentNode === gameCanvas) {
                gameCanvas.removeChild(star);
            }
            if (gameActive) {
                // Solo crear nueva si el juego sigue activo
                // No llamamos recursivamente aquí para evitar explosión de estrellas
            }
        }, duration);

        // Crear más estrellas recursivamente
        if (gameActive) {
            const nextStarTime = 500 + Math.random() * 1000;
            setTimeout(createFallingStar, nextStarTime);
        }
    }

    function catchStar(e) {
        if (!gameActive) return;

        // Verificar si el clic fue en una estrella
        if (e.target.classList.contains('falling-star')) {
            const star = e.target;

            // Crear efecto de explosión
            const explosion = document.createElement('div');
            explosion.textContent = '✨';
            explosion.style.position = 'absolute';
            explosion.style.fontSize = '2rem';
            explosion.style.left = `${star.offsetLeft}px`;
            explosion.style.top = `${star.offsetTop}px`;
            explosion.style.zIndex = '20';
            explosion.style.animation = 'pop 0.5s forwards';
            gameCanvas.appendChild(explosion);

            // Eliminar estrella
            star.remove();

            // Aumentar puntuación
            score++;
            const scoreDisplay = document.getElementById('scoreDisplay');
            if (scoreDisplay) scoreDisplay.textContent = `Puntos: ${score}`;

            // Remover explosión después de la animación
            setTimeout(() => {
                if (explosion.parentNode === gameCanvas) {
                    gameCanvas.removeChild(explosion);
                }
            }, 500);

            // Verificar si ganó
            if (score >= 20) {
                endGame(true);
            }
        }
    }

    function endGame(win) {
        gameActive = false;
        gameCanvas.innerHTML = '';

        const message = document.createElement('div');
        message.className = 'start-message';
        message.innerHTML = win
            ? '¡Felicidades! 🌟<br>Has atrapado todas las estrellas de la suerte.'
            : 'Juego Terminado';

        gameCanvas.appendChild(message);

        // Reiniciar botón
        startGameBtn.innerHTML = '<i class="fas fa-redo"></i> Jugar de Nuevo';
    }
});

// Estilos para la animación de explosión
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes pop {
    0% { transform: scale(0.5); opacity: 1; }
    100% { transform: scale(2); opacity: 0; }
}`;
document.head.appendChild(styleSheet);

// Bear Button Logic
document.addEventListener('DOMContentLoaded', () => {
    const bearBtn = document.getElementById('bearBtn');
    const bearMsg = document.getElementById('bearMsg');
    const bearYesBtn = document.getElementById('bearYesBtn');
    let isMsgShown = false;

    if (bearBtn) {
        bearBtn.addEventListener('click', () => {
            // "Caught" animation
            bearBtn.classList.add('caught');

            // Redirect to playlist page after animation
            setTimeout(() => {
                // Trigger Exit Transition (Blur out) if needed, but we can just go
                document.body.classList.remove('loaded');
                document.body.classList.add('loading-state');

                setTimeout(() => {
                    window.location.href = 'playlist.html';
                }, 500);
            }, 500);
        });
    }

    if (bearYesBtn) {
        bearYesBtn.addEventListener('click', () => {
            // Action for "Yes"
            // Using SweetAlert2 if available or standard alert for now.
            // Since we didn't add SweetAlert, let's make a nice formatted system alert or replace content.
            alert('¡Gracias! Alan te manda un abrazo de oso virtual 🐻💕');
            bearMsg.classList.remove('show');
            isMsgShown = false;
        });
    }

    // Close on click outside
    document.addEventListener('click', (e) => {
        if (isMsgShown && !bearBtn.contains(e.target) && !bearMsg.contains(e.target)) {
            bearMsg.classList.remove('show');
            isMsgShown = false;
        }
    });
});

// Loader & Page Transitions
window.addEventListener('load', () => {
    // Force scroll to top
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // 1. Initial State is handled by CSS (body.loading-state)
    const loaderWrapper = document.getElementById('loader-wrapper');
    if (!loaderWrapper) {
        // For pages without loader (like letter.html), unblur immediately
        setTimeout(() => {
            document.body.classList.remove('loading-state');
            document.body.classList.add('loaded');
        }, 100);
        return;
    }

    // Simulate a minimum time or wait for load (already waited for load)
    // 2 loops of 3s each = 6000ms
    setTimeout(() => {
        // 2. Shrink content and show red ball
        loaderWrapper.classList.add('exiting');

        // 3. Splash effect after shrink finishes
        setTimeout(() => {
            loaderWrapper.classList.add('splashing');

            // 4. Reveal Page content concurrently with splash
            // We remove the blur filter from body
            document.body.classList.remove('loading-state');
            document.body.classList.add('loaded'); // Ensures opacity is 1 and blur is 0

            // 5. Cleanup
            setTimeout(() => {
                loaderWrapper.style.display = 'none';
            }, 800); // Wait for splash animation

        }, 1200); // Wait for shrink/ball appear animation (0.6s + 0.4s buffer)

    }, 6000); // 2 Loops duration

});

// Link Click Interception (Page Transitions)
document.addEventListener('DOMContentLoaded', () => {
    // Initial class for CSS to know JS is active
    document.body.classList.add('loading-state');

    const links = document.querySelectorAll('a');
    links.forEach(link => {
        if (link.hostname === window.location.hostname && !link.hash && link.target !== '_blank') {
            link.addEventListener('click', (e) => {
                const targetUrl = new URL(link.href);
                const currentUrl = new URL(window.location.href);
                if (targetUrl.pathname === currentUrl.pathname && targetUrl.search === currentUrl.search) return;

                e.preventDefault();
                const href = link.href;

                // Trigger Exit Transition (Blur out)
                document.body.classList.remove('loaded');
                document.body.classList.add('loading-state'); // Re-apply heavy blur

                setTimeout(() => {
                    window.location.href = href;
                }, 800);
            });
        }
    });
});

