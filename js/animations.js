// ===== ANIMATION MODULES =====
import { getRandomColor, isMobile, prefersReducedMotion } from './utils.js';

/**
 * Initialize particle system
 */
export function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    const particleCount = isMobile() ? 25 : 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        const randomX = Math.random() * 100;
        const randomDelay = Math.random() * 15;
        const randomDuration = 10 + Math.random() * 10;

        particle.style.left = `${randomX}%`;
        particle.style.animationDelay = `${randomDelay}s`;
        particle.style.animationDuration = `${randomDuration}s`;

        const colors = ['#667eea', '#764ba2', '#00f2fe', '#f6d365'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];

        particlesContainer.appendChild(particle);
    }
}

/**
 * Create confetti effect at element position
 * @param {HTMLElement} element - Element to create confetti at
 */
export function createConfetti(element) {
    const rect = element.getBoundingClientRect();
    const confettiCount = 20;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = `${rect.left + rect.width / 2}px`;
        confetti.style.top = `${rect.top}px`;
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = getRandomColor();
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        confetti.style.borderRadius = '50%';

        document.body.appendChild(confetti);

        const angle = (Math.PI * 2 * i) / confettiCount;
        const velocity = 5 + Math.random() * 5;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity - 5;

        animateConfetti(confetti, vx, vy);
    }
}

/**
 * Animate confetti particle
 * @param {HTMLElement} element - Confetti element
 * @param {Number} vx - X velocity
 * @param {Number} vy - Y velocity
 */
function animateConfetti(element, vx, vy) {
    let x = parseFloat(element.style.left);
    let y = parseFloat(element.style.top);
    let opacity = 1;

    function update() {
        vy += 0.5;
        x += vx;
        y += vy;
        opacity -= 0.02;

        element.style.left = `${x}px`;
        element.style.top = `${y}px`;
        element.style.opacity = opacity;

        if (opacity > 0) {
            requestAnimationFrame(update);
        } else {
            element.remove();
        }
    }

    update();
}

/**
 * Create celebration particles for resolution completion
 * @param {HTMLElement} element - Element to create celebration at
 */
export function createResolutionCelebration(element) {
    const rect = element.getBoundingClientRect();
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = `${rect.left + rect.width / 2}px`;
        particle.style.top = `${rect.top + rect.height / 2}px`;
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.backgroundColor = getRandomColor();
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.borderRadius = '50%';
        particle.textContent = ['🎉', '⭐', '✨', '🎊'][Math.floor(Math.random() * 4)];
        particle.style.fontSize = '16px';

        document.body.appendChild(particle);

        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 8 + Math.random() * 4;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity - 3;

        animateCelebrationParticle(particle, vx, vy);
    }
}

/**
 * Animate celebration particle
 * @param {HTMLElement} element - Particle element
 * @param {Number} vx - X velocity
 * @param {Number} vy - Y velocity
 */
function animateCelebrationParticle(element, vx, vy) {
    let x = parseFloat(element.style.left);
    let y = parseFloat(element.style.top);
    let opacity = 1;
    let rotation = 0;

    function update() {
        vy += 0.5;
        x += vx;
        y += vy;
        opacity -= 0.02;
        rotation += 10;

        element.style.left = `${x}px`;
        element.style.top = `${y}px`;
        element.style.opacity = opacity;
        element.style.transform = `rotate(${rotation}deg)`;

        if (opacity > 0) {
            requestAnimationFrame(update);
        } else {
            element.remove();
        }
    }

    update();
}
