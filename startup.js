// Service Worker Registration
if (location.protocol !== 'file:' && window.isSecureContext && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./service-worker.js')
            .catch(() => { /* Offline caching may be unavailable in private browsing. */ });
    });
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const splash = document.getElementById('splash-screen');
        splash.classList.add('fade-out');
        setTimeout(() => {
            splash.style.display = 'none';
            initializeApp();
        }, reduceMotion ? 0 : 350);
    }, reduceMotion ? 0 : 240);
});

function initializeApp() {
    // Audio system başlat
    audioManager.init();

    // Kan damlası animasyonları oluştur
    if (!reduceMotion) createBloodDrops();

    // Ses kontrol butonları
    setupAudioControls();

    // Haptic feedback setup
    setupHapticFeedback();

    // Swipe gestures
    setupSwipeGestures();
}

function createBloodDrops() {
    const container = document.getElementById('blood-drops');
    const dropCount = 15;

    for (let i = 0; i < dropCount; i++) {
        const drop = document.createElement('div');
        drop.className = 'blood-drop';
        drop.style.left = Math.random() * 100 + '%';
        drop.style.animationDelay = Math.random() * 10 + 's';
        drop.style.animationDuration = (10 + Math.random() * 10) + 's';
        container.appendChild(drop);
    }
}

function setupAudioControls() {
    const sfxToggle = document.getElementById('sfx-toggle');
    const sfxOnIcon = document.getElementById('sfx-on-icon');
    const sfxOffIcon = document.getElementById('sfx-off-icon');

    sfxToggle.setAttribute('aria-pressed', String(audioManager.sfxEnabled));
    if (!audioManager.audioContext) sfxToggle.disabled = true;
    // İlk durumu ayarla
    if (!audioManager.sfxEnabled) {
        sfxOnIcon.classList.add('hidden');
        sfxOffIcon.classList.remove('hidden');
    }

    sfxToggle.addEventListener('click', () => {
        const enabled = audioManager.toggleSFX();
        sfxOnIcon.classList.toggle('hidden', !enabled);
        sfxOffIcon.classList.toggle('hidden', enabled);
        sfxToggle.setAttribute('aria-pressed', String(enabled));
    });
}

function setupHapticFeedback() {
    // Tüm butonlara haptic feedback ve ses efekti ekle
    document.addEventListener('click', (e) => {
        if (audioManager.audioContext?.state === 'suspended') {
            audioManager.audioContext.resume().catch(() => {});
        }
        if (e.target.closest('button')) {
            // Haptic feedback (titreşim)
            if ('vibrate' in navigator) {
                navigator.vibrate(10); // 10ms titreşim
            }

            // Click sound effect
            if (window.audioManager && audioManager.sfxEnabled) {
                audioManager.playClick();
            }
        }
    });
}

// Restrict the shortcut to deliberate horizontal swipes on the active card.
function setupSwipeGestures() {
    const card = document.getElementById('role-card');
    let start;
    card.addEventListener('touchstart', event => {
        start = event.touches.length === 1 && card.classList.contains('revealed')
            ? event.touches[0] : null;
    }, { passive: true });
    card.addEventListener('touchcancel', () => { start = null; });
    card.addEventListener('touchend', event => {
        if (!start) return;
        const end = event.changedTouches[0];
        const dx = start.clientX - end.clientX;
        const dy = start.clientY - end.clientY;
        start = null;
        if (dx > 60 && dx > Math.abs(dy) * 2) {
            document.getElementById('next-player-btn').click();
        }
    });
}
