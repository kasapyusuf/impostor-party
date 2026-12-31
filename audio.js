// Kasabın Imposter - Audio System
// Web Audio API ile sadece ses efektleri yönetimi (Arka plan müziği YOK)

class AudioManager {
    constructor() {
        this.audioContext = null;
        this.sfxEnabled = true;
        this.sfxGainNode = null;

        // LocalStorage'dan ayarları yükle
        this.loadSettings();
    }

    // Audio Context'i başlat (kullanıcı etkileşimi gerekli)
    init() {
        if (!this.audioContext) {
            try {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();

                // Gain node oluştur (volume control için)
                this.sfxGainNode = this.audioContext.createGain();
                this.sfxGainNode.connect(this.audioContext.destination);
                this.sfxGainNode.gain.value = this.sfxEnabled ? 0.5 : 0;
            } catch (e) {
                console.log('Audio context init error:', e);
            }
        }
    }

    // Ayarları LocalStorage'a kaydet
    saveSettings() {
        try {
            localStorage.setItem('audioSettings', JSON.stringify({ sfx: this.sfxEnabled }));
        } catch {
            // Sound can still be toggled for the current page.
        }
    }

    // Ayarları LocalStorage'dan yükle
    loadSettings() {
        try {
            const saved = localStorage.getItem('audioSettings');
            if (saved) {
                const settings = JSON.parse(saved);
                this.sfxEnabled = typeof settings.sfx === 'boolean' ? settings.sfx : true;
            }
        } catch (e) {
            this.sfxEnabled = true;
        }
    }

    // Ses efektlerini aç/kapat
    toggleSFX() {
        this.sfxEnabled = !this.sfxEnabled;
        this.saveSettings();

        if (this.sfxGainNode) {
            this.sfxGainNode.gain.setValueAtTime(
                this.sfxEnabled ? 0.5 : 0,
                this.audioContext.currentTime
            );
        }

        return this.sfxEnabled;
    }

    // Kart flip sesi
    playCardFlip() {
        if (!this.audioContext || !this.sfxEnabled) return;

        try {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(600, this.audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(200, this.audioContext.currentTime + 0.1);

            gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.15);

            oscillator.connect(gainNode);
            gainNode.connect(this.sfxGainNode);

            oscillator.start();
            oscillator.stop(this.audioContext.currentTime + 0.15);
        } catch (e) {
            console.log('Card flip sound error:', e);
        }
    }

    // Buton click sesi
    playClick() {
        if (!this.audioContext || !this.sfxEnabled) return;

        try {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.type = 'square';
            oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);

            gainNode.gain.setValueAtTime(0.15, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.05);

            oscillator.connect(gainNode);
            gainNode.connect(this.sfxGainNode);

            oscillator.start();
            oscillator.stop(this.audioContext.currentTime + 0.05);
        } catch (e) {
            console.log('Click sound error:', e);
        }
    }

    // Imposter reveal sesi (dramatik)
    playImposterReveal() {
        if (!this.audioContext || !this.sfxEnabled) return;

        try {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.type = 'sawtooth';
            oscillator.frequency.setValueAtTime(100, this.audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(50, this.audioContext.currentTime + 0.5);

            gainNode.gain.setValueAtTime(0.4, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.8);

            oscillator.connect(gainNode);
            gainNode.connect(this.sfxGainNode);

            oscillator.start();
            oscillator.stop(this.audioContext.currentTime + 0.8);
        } catch (e) {
            console.log('Reveal sound error:', e);
        }
    }

    // Başarılı aksiyon sesi
    playSuccess() {
        if (!this.audioContext || !this.sfxEnabled) return;

        try {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(523.25, this.audioContext.currentTime); // C5
            oscillator.frequency.setValueAtTime(659.25, this.audioContext.currentTime + 0.1); // E5
            oscillator.frequency.setValueAtTime(783.99, this.audioContext.currentTime + 0.2); // G5

            gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.4);

            oscillator.connect(gainNode);
            gainNode.connect(this.sfxGainNode);

            oscillator.start();
            oscillator.stop(this.audioContext.currentTime + 0.4);
        } catch (e) {
            console.log('Success sound error:', e);
        }
    }
}

// Global audio manager instance
const audioManager = new AudioManager();
window.audioManager = audioManager;
