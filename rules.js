// Stateless rules shared by the browser and Node's built-in test runner.
const ImpostorRules = (() => {
    const minPlayers = 3;
    const maxPlayers = 15;

    function playerName(raw, players) {
        const name = raw.normalize('NFC').replace(/\s+/gu, ' ').trim();
        if (!name || /[\p{Cc}\p{Bidi_Control}\u200B\u2060]/u.test(name) || !/[^\p{C}\p{Z}]/u.test(name)) return { error: 'Bir oyuncu adı girin.' };
        if (name.length > 15) return { error: 'En fazla 15 karakter kullanın.' };
        if (players.length >= maxPlayers) return { error: 'En fazla 15 kişi oynayabilir.' };
        const key = value => value.toLocaleLowerCase('tr-TR').replace(/\p{Cf}/gu, '');
        if (players.some(player => key(player) === key(name))) {
            return { error: 'Bu ad zaten listede. Başka bir ad seçin.' };
        }
        return { name };
    }

    function limit(count) {
        if (!Number.isInteger(count) || count < minPlayers || count > maxPlayers) return 0;
        return count < 5 ? 1 : count < 10 ? 2 : 3;
    }

    function deal(players, count, random = Math.random) {
        if (!Number.isInteger(count) || count < 1 || count > limit(players.length)) {
            throw new RangeError('Geçersiz oyuncu veya Imposter sayısı.');
        }
        // Sample distinct indexes without changing the order in which people play.
        const indexes = players.map((_, i) => i);
        const roles = players.map(name => ({ name, type: 'civilian' }));
        for (let i = 0; i < count; i++) {
            const pick = Math.floor(random() * indexes.length);
            const [index] = indexes.splice(pick, 1);
            roles[index].type = 'imposter';
        }
        return roles;
    }

    function advance(phase, action) {
        if (phase === 'hidden' && action === 'reveal') return 'revealed';
        if (phase === 'revealed' && action === 'next') return 'passing';
        if (phase === 'passing' && action === 'ready') return 'hidden';
        return phase;
    }

    function savedList(raw, fallback = []) {
        try {
            const entries = JSON.parse(raw);
            if (Array.isArray(entries)) {
                const list = entries.filter(item => typeof item === 'string' && item.trim());
                if (list.length) return list;
            }
        } catch {
            // A corrupt setting must not prevent a new game.
        }
        return [...fallback];
    }

    return { minPlayers, maxPlayers, playerName, limit, deal, advance, savedList };
})();

if (typeof module !== 'undefined') module.exports = ImpostorRules;
