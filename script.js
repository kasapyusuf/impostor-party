document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const playerNameInput = document.getElementById('player-name');
    const addPlayerBtn = document.getElementById('add-player-btn');
    const playerListContainer = document.getElementById('player-list');
    const playerCountDisplay = document.getElementById('player-count');
    const startGameBtn = document.getElementById('start-game-btn');
    const imposterSegments = document.querySelectorAll('.segment');
    const validationMsg = document.getElementById('player-limit-msg');
    const modeEveryone = document.getElementById('mode-everyone-knows');
    const modeNoOne = document.getElementById('mode-no-one-knows');
    const modeHint = document.getElementById('mode-hint');

    // --- State ---
    const players = [];
    let selectedImposterCount = 1;
    const { minPlayers: MIN_PLAYERS, maxPlayers: MAX_PLAYERS } = ImpostorRules;
    const roleCard = document.getElementById('role-card');
    const word = document.getElementById('secret-word');
    const nextPlayer = document.getElementById('next-player-btn');
    const playerLabel = document.getElementById('current-player-name');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Game State
    let gameRoles = [];
    let currentPlayerIndex = 0;
    let turnState = 'setup';
    let handoffTimer = null;
    let wheelTimer = null;
    let currentSecret = {}; // {category, word}
    let isTrollRound = false; // Everyone knows
    let isChaosRound = false; // No one knows
    let revealTimer = null;
    let revealTimeLeft = 10;
    let isHintMode = false;
    let imposterHint = null;

    // Keep preferences usable for the session if storage is blocked or full.
    function readSetting(key) {
        try { return localStorage.getItem(key); }
        catch { return null; }
    }

    function saveSetting(key, value) {
        try {
            if (value === null) localStorage.removeItem(key);
            else localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch {
            alert('Tarayıcı kaydedemedi. Değişiklik yalnızca bu oturumda geçerli.');
            return false;
        }
    }

    let customWordList = ImpostorRules.savedList(readSetting('kasap_custom_words'));

    function playClickSound() {
        if (window.audioManager && typeof window.audioManager.playClick === 'function') {
            window.audioManager.playClick();
        }
    }

    // Default Punishments
    const defaultPunishments = [
        "10 Şınav Çek 💪",
        "Bir Şarkı Söyle 🎤",
        "Taklit Yap 🎭",
        "En Sevmediğin Yemeği Söyle 🤢",
        "Dondurma Ismarla 🍦",
        "Bir Fıkra Anlat 🤣",
        "3 Tur Sus 🤐",
        "Dans Et 💃",
        "Herkesin Elini Öp 👋",
        "Gerçek Bir Sırrını Anlat 🤫"
    ];
    let activePunishments = ImpostorRules.savedList(readSetting('kasap_custom_punishments'), defaultPunishments);
    let isPunishmentEnabled = readSetting('kasap_punishment_enabled') !== 'false';

    // --- Core Functions: Setup ---

    function updateUI() {
        // Player List Rendering
        playerListContainer.innerHTML = '';
        if (players.length === 0) {
            playerListContainer.innerHTML = '<div class="empty-state">Henüz oyuncu eklenmedi.</div>';
        } else {
            players.forEach((player, index) => {
                const el = document.createElement('div');
                el.className = 'player-item';

                // Visible controls
                const showUp = index > 0;
                const showDown = index < players.length - 1;

                el.innerHTML = `
                    <div class="player-controls-left">
                        <button class="control-btn reorder"
                                style="visibility: ${showUp ? 'visible' : 'hidden'}" title="Yukarı Taşı">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="18 15 12 9 6 15"></polyline>
                            </svg>
                        </button>
                        <button class="control-btn reorder"
                                style="visibility: ${showDown ? 'visible' : 'hidden'}" title="Aşağı Taşı">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="6 9 12 15 18 9"></polyline>
                            </svg>
                        </button>
                    </div>
                    <span class="player-name"></span>
                    <button class="control-btn delete" title="Sil">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                `;
                el.querySelector('.player-name').textContent = `${index + 1}. ${player}`;
                const [up, down] = el.querySelectorAll('.reorder');
                up.addEventListener('click', () => movePlayer(index, -1));
                down.addEventListener('click', () => movePlayer(index, 1));
                el.querySelector('.delete').addEventListener('click', () => removePlayer(index));
                el.querySelectorAll('button').forEach(button => {
                    button.setAttribute('aria-label', player + ' · ' + button.title);
                });
                playerListContainer.appendChild(el);
            });
        }

        // Count Update
        playerCountDisplay.textContent = `(${players.length})`;

        // Imposter Logic Update
        updateImposterOptions();

        // Button State
        const isValid = players.length >= MIN_PLAYERS && players.length <= MAX_PLAYERS;
        startGameBtn.disabled = !isValid;

        playerNameInput.removeAttribute('aria-invalid');
        validationMsg.textContent = isValid ? '' : `En az ${MIN_PLAYERS}, en fazla ${MAX_PLAYERS} oyuncu gerekli.`;
        validationMsg.classList.toggle('visible', !isValid);
    }

    function updateImposterOptions() {
        const maximum = ImpostorRules.limit(players.length) || 1;
        const descriptions = [
            '', '3–4 oyuncu için 1 Imposter.', '5–9 oyuncu için en fazla 2 Imposter.',
            '10–15 oyuncu için en fazla 3 Imposter.'
        ];
        document.getElementById('imposter-rule-text').textContent = descriptions[maximum];
        selectedImposterCount = Math.min(selectedImposterCount, maximum);
        imposterSegments.forEach(btn => {
            const value = Number(btn.dataset.value);
            btn.disabled = value > maximum;
            btn.classList.toggle('active', value === selectedImposterCount);
            btn.setAttribute('aria-pressed', String(value === selectedImposterCount));
        });
    }

    function addPlayer() {
        const { name, error } = ImpostorRules.playerName(playerNameInput.value, players);
        if (error) {
            validationMsg.textContent = error;
            validationMsg.classList.add('visible');
            playerNameInput.setAttribute('aria-invalid', 'true');
            playerNameInput.focus();
            return;
        }
        players.push(name);
        playerNameInput.value = '';
        playerNameInput.focus();
        updateUI();
    }

    // --- Core Functions: Game Logic ---

    function assignRoles() {
        // 1. Get Secret Word
        if (typeof getRandomWord === 'function') {
            // Check for Custom Words first
            if (customWordList.length > 0 && Math.random() < 0.5) {
                currentSecret = {
                    category: "Özel Liste ✏️",
                    word: customWordList[Math.floor(Math.random() * customWordList.length)]
                };
            } else {
                currentSecret = getRandomWord();
            }
        } else {
            // Fallback if utils not loaded
            currentSecret = { category: "Hata", word: "Utils.js Yüklenmedi" };
        }

        // 2. Determine Special Modes
        isTrollRound = false;
        isChaosRound = false;

        const everyoneKnows = modeEveryone.checked;
        const noOneKnows = modeNoOne.checked;
        isHintMode = modeHint && modeHint.checked; // Update state
        imposterHint = null; // Reset hint

        // Get Hint if enabled
        if (isHintMode && currentSecret.category && currentSecret.word) {
            imposterHint = getRelatedWord(currentSecret.category, currentSecret.word);
        }

        // If both modes are enabled, randomly choose one with 1% chance each
        if (everyoneKnows && noOneKnows) {
            const random = Math.random();
            if (random < 0.01) {
                // 1% chance for Troll mode
                isTrollRound = true;
            } else if (random < 0.02) {
                // 1% chance for Chaos mode (between 0.01 and 0.02)
                isChaosRound = true;
            }
        } else if (everyoneKnows && Math.random() < 0.01) {
            // 1% chance if only Troll mode is enabled
            isTrollRound = true;
        } else if (noOneKnows && Math.random() < 0.01) {
            // 1% chance if only Chaos mode is enabled
            isChaosRound = true;
        }

        gameRoles = ImpostorRules.deal(players, selectedImposterCount);
    }

    function clearCard() {
        roleCard.classList.remove('revealed');
        roleCard.querySelector('.role-card-back').classList.remove('imposter');
        roleCard.setAttribute('aria-expanded', 'false');
        roleCard.setAttribute('aria-disabled', 'true');
        roleCard.removeAttribute('aria-label');
        word.textContent = '';
        playerLabel.textContent = '';
        nextPlayer.classList.add('hidden');
    }

    function prepareCard(focus = true) {
        const player = gameRoles[currentPlayerIndex];
        playerLabel.textContent = `${player.name} · ${currentPlayerIndex + 1}/${gameRoles.length}`;
        roleCard.setAttribute('aria-label', `${player.name}, kartını görmek için etkinleştir`);
        roleCard.removeAttribute('aria-disabled');
        nextPlayer.textContent = currentPlayerIndex === gameRoles.length - 1
            ? 'TARTIŞMAYA GEÇ' : 'SIRADAKİ OYUNCUYA GEÇ';
        if (focus && !confirmModal.open && !document.hidden) roleCard.focus();
    }

    function transition(action) {
        const phase = ImpostorRules.advance(turnState, action);
        if (turnState === phase) return false;
        turnState = phase;
        return true;
    }

    function revealRole() {
        if (!transition('reveal')) return;
        // The next player's word must not appear in the DOM before they reveal it.
        const player = gameRoles[currentPlayerIndex];
        const hiddenRole = player.type === 'imposter' && !isChaosRound && !isTrollRound;
        let text = isChaosRound ? '???' : currentSecret.word;
        if (hiddenRole) {
            text = 'IMPOSTER SENSİN';
            if (isHintMode && imposterHint) text += `

💡 İpucu: ${imposterHint}`;
        }
        word.textContent = text;
        roleCard.setAttribute('aria-label', text);
        roleCard.setAttribute('aria-expanded', 'true');
        roleCard.querySelector('.role-card-back').classList.toggle('imposter', hiddenRole);
        roleCard.classList.add('revealed');
        window.audioManager?.playCardFlip();
        nextPlayer.classList.remove('hidden');
    }

    function nextTurn() {
        if (!transition('next')) return;
        clearCard();
        playerLabel.textContent = 'Kart kapanıyor…';
        playClickSound();
        handoffTimer = setTimeout(() => {
            if (!transition('ready')) return;
            currentPlayerIndex++;
            if (currentPlayerIndex < gameRoles.length) prepareCard();
            else finishSetup();
        }, reducedMotion.matches ? 300 : 600);
    }

    function finishSetup() {
        turnState = 'discussion';
        document.getElementById('game-area').classList.add('hidden');
        document.getElementById('discussion-area').classList.remove('hidden');
        const speaker = document.getElementById('start-speaker');
        speaker.textContent = gameRoles[Math.floor(Math.random() * gameRoles.length)].name;
        if (!confirmModal.open) speaker.focus();
        startRevealTimer();
    }

    function clearRound() {
        clearTimeout(handoffTimer);
        clearInterval(revealTimer);
        closeWheel();
        clearCard();
        resetRevealUI();
        gameRoles = [];
        currentPlayerIndex = 0;
        currentSecret = {};
        imposterHint = null;
        document.getElementById('imposter-names-display').textContent = '';
        document.getElementById('start-speaker').textContent = '';
        document.getElementById('discussion-area').classList.add('hidden');
    }

    function resetGame() {
        clearRound();
        turnState = 'setup';
        document.getElementById('game-area').classList.add('hidden');
        document.getElementById('setup-area').classList.remove('hidden');
        document.getElementById('settings-area').classList.remove('hidden');
        document.querySelector('footer').classList.remove('hidden');
        updateUI();
        playerNameInput.focus();
    }

    function startNewGame() {
        if (!ImpostorRules.limit(players.length)) return;
        clearRound();
        assignRoles();
        turnState = 'hidden';
        document.getElementById('setup-area').classList.add('hidden');
        document.getElementById('settings-area').classList.add('hidden');
        document.querySelector('footer').classList.add('hidden');
        document.getElementById('game-area').classList.remove('hidden');
        prepareCard();
    }

    // --- Reveal Imposter Logic ---

    function startRevealTimer() {
        const revealBtn = document.getElementById('reveal-imposter-btn');
        const punishmentBtn = document.getElementById('open-punishment-btn');

        revealTimeLeft = 10;

        // Setup Reveal Button
        if (revealBtn) {
            revealBtn.disabled = true;
            revealBtn.innerHTML = `<span class="timer-icon">⏱️</span> Imposteri Gör (<span id="reveal-timer">${revealTimeLeft}</span>)`;
            revealBtn.classList.remove('hidden');
        }

        // Setup Punishment Button
        if (punishmentBtn) {
            // Only show if enabled
            if (isPunishmentEnabled) {
                punishmentBtn.classList.remove('hidden');
                punishmentBtn.disabled = true;
                punishmentBtn.innerHTML = `🎡 CEZA ÇARKI (${revealTimeLeft})`;
                punishmentBtn.style.opacity = "0.5";
                punishmentBtn.style.cursor = "not-allowed";
            } else {
                punishmentBtn.classList.add('hidden');
            }
        }

        if (revealTimer) clearInterval(revealTimer);

        revealTimer = setInterval(() => {
            revealTimeLeft--;
            const span = document.getElementById('reveal-timer');
            if (span) span.textContent = revealTimeLeft;

            // Update Punishment Button Text
            if (punishmentBtn) {
                punishmentBtn.innerHTML = `🎡 CEZA ÇARKI (${revealTimeLeft})`;
            }

            if (revealTimeLeft <= 0) {
                clearInterval(revealTimer);

                // Enable Reveal Button
                if (revealBtn) {
                    revealBtn.disabled = false;
                    revealBtn.innerHTML = `<span class="timer-icon">👁️</span> Imposteri Gör`;
                }

                // Enable Punishment Button
                if (punishmentBtn) {
                    punishmentBtn.disabled = false;
                    punishmentBtn.innerHTML = `🎡 CEZA ÇARKI`;
                    punishmentBtn.style.opacity = "1";
                    punishmentBtn.style.cursor = "pointer";
                }

                playClickSound(); // Notification sound
            }
        }, 1000);
    }

    function revealImposter() {
        const resultArea = document.getElementById('imposter-result');
        const namesDisplay = document.getElementById('imposter-names-display');
        const btn = document.getElementById('reveal-imposter-btn');

        // Find Imposters
        const imposters = gameRoles.filter(p => p.type === 'imposter').map(p => p.name);
        const mode = isChaosRound ? 'Kimse kelimeyi görmedi.' : isTrollRound ? 'Herkes kelimeyi gördü.' : '';

        namesDisplay.textContent = [imposters.join(', '), 'Kelime · ' + currentSecret.word, mode]
            .filter(Boolean).join('\n');
        if (resultArea) resultArea.classList.remove('hidden');
        if (btn) btn.classList.add('hidden'); // Hide button after reveal

        namesDisplay.focus();

        // Play dramatic reveal sound
        if (window.audioManager) {
            window.audioManager.playImposterReveal();
        }
    }

    function resetRevealUI() {
        const btn = document.getElementById('reveal-imposter-btn');
        const resultArea = document.getElementById('imposter-result');

        if (btn) {
            btn.classList.remove('hidden');
            btn.disabled = true;
            btn.innerHTML = `<span class="timer-icon">⏱️</span> Imposteri Gör (<span id="reveal-timer">10</span>)`;
        }
        if (resultArea) resultArea.classList.add('hidden');
    }

    function removePlayer(index) {
        players.splice(index, 1);
        updateUI();
        playerNameInput.focus();
    }

    function movePlayer(index, direction) {
        if (direction === -1 && index > 0) {
            [players[index], players[index - 1]] = [players[index - 1], players[index]];
        } else if (direction === 1 && index < players.length - 1) {
            [players[index], players[index + 1]] = [players[index + 1], players[index]];
        }
        updateUI();
        const row = playerListContainer.children[index + direction];
        if (row) {
            const buttons = row.querySelectorAll('.reorder');
            const preferred = buttons[direction === -1 ? 0 : 1];
            const other = buttons[direction === -1 ? 1 : 0];
            (preferred.style.visibility === 'hidden' ? other : preferred).focus();
        }
    }

    // --- Event Listeners ---

    addPlayerBtn.addEventListener('click', addPlayer);

    playerNameInput.addEventListener('input', () => {
        if (!playerNameInput.hasAttribute('aria-invalid')) return;
        playerNameInput.removeAttribute('aria-invalid');
        validationMsg.textContent = '';
        validationMsg.classList.remove('visible');
    });
    playerNameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.isComposing && !e.repeat) addPlayer();
    });

    imposterSegments.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.disabled) return;
            selectedImposterCount = parseInt(btn.dataset.value);
            updateUI();
        });
    });

    startGameBtn.addEventListener('click', startNewGame);
    roleCard.addEventListener('click', revealRole);
    roleCard.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        if (!event.repeat) revealRole();
    });
    nextPlayer.addEventListener('click', nextTurn);
    function concealCard() {
        if (turnState !== 'revealed') return;
        clearCard();
        turnState = 'hidden';
        prepareCard(false);
    }
    window.addEventListener('blur', concealCard);
    window.addEventListener('pagehide', concealCard);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            concealCard();
        } else if (turnState === 'hidden' && !document.hidden && !confirmModal.open) {
            roleCard.focus();
        }
    });
    const confirmModal = document.getElementById('confirmation-modal');

    function confirmExit() {
        if (confirmModal.showModal) confirmModal.showModal();
        else if (confirm('Tur sonlandırılsın mı?')) resetGame();
    }
    document.getElementById('restart-game-btn').addEventListener('click', confirmExit);
    document.getElementById('back-to-menu-btn').addEventListener('click', confirmExit);
    document.getElementById('confirm-yes-btn').addEventListener('click', () => {
        confirmModal.close();
        resetGame();
    });
    document.getElementById('confirm-no-btn').addEventListener('click', () => confirmModal.close());
    document.getElementById('new-game-btn').addEventListener('click', () => {
        if (document.getElementById('imposter-result').classList.contains('hidden')
            && !confirm('Rolleri açıklamadan yeni bir tur başlatılsın mı?')) return;
        startNewGame();
    });

    const revealBtn = document.getElementById('reveal-imposter-btn');
    if (revealBtn) {
        revealBtn.addEventListener('click', revealImposter);
    }

    // --- Feature Event Listeners ---

    // 1. Custom Words
    const customWordsBtn = document.getElementById('open-custom-words-btn');
    const customWordsInline = document.getElementById('custom-words-inline'); // Changed from Modal
    const saveCustomWordsBtn = document.getElementById('save-custom-words-btn');
    const cancelCustomWordsBtn = document.getElementById('cancel-custom-words-btn');
    const customWordsInput = document.getElementById('custom-words-input');

    if (customWordsBtn) {
        customWordsBtn.addEventListener('click', () => {
            // Toggle Inline
            if (customWordsInline.classList.contains('hidden')) {
                customWordsInline.classList.remove('hidden');
                // Load existing
                customWordsInput.value = customWordList.join(', ');
                customWordsInput.focus();
            } else {
                customWordsInline.classList.add('hidden');
            }
        });

        saveCustomWordsBtn.addEventListener('click', () => {
            const raw = customWordsInput.value;
            // Split ONLY by comma as requested
            const words = raw.split(',').map(w => w.trim()).filter(w => w.length > 0);

            if (words.length > 0) {
                customWordList = words;
                if (saveSetting('kasap_custom_words', words)) alert(`${words.length} kelime kaydedildi!`);
            } else {
                customWordList = [];
                if (saveSetting('kasap_custom_words', null)) alert('Özel liste temizlendi.');
            }

            customWordsInline.classList.add('hidden');
            updateCustomButtonText();
        });

        cancelCustomWordsBtn.addEventListener('click', () => {
            customWordsInline.classList.add('hidden');
        });
    }

    function updateCustomButtonText() {
        customWordsBtn.textContent = customWordList.length > 0
            ? `✏️ Kelimeleri Düzenle (${customWordList.length})` : '✏️ Kendi Kelimelerini Ekle';
    }

    // Init custom words on load
    updateCustomButtonText();


    // 3. Custom Punishments Logic
    const punishmentToggle = document.getElementById('punishment-toggle');
    const editPunishmentsBtn = document.getElementById('edit-punishments-btn');
    const customPunishmentsInline = document.getElementById('custom-punishments-inline');
    const savePunishmentsBtn = document.getElementById('save-punishments-btn');
    const cancelPunishmentsBtn = document.getElementById('cancel-punishments-btn');
    const customPunishmentsInput = document.getElementById('custom-punishments-input');
    const punishmentEditContainer = document.getElementById('punishment-edit-container');

    if (punishmentToggle) punishmentToggle.checked = isPunishmentEnabled;

    // Toggle Handler
    if (punishmentToggle) {
        // Initial State for Edit Button
        if (punishmentEditContainer) {
            punishmentEditContainer.style.display = isPunishmentEnabled ? 'block' : 'none';
        }

        punishmentToggle.addEventListener('change', (e) => {
            isPunishmentEnabled = e.target.checked;
            saveSetting('kasap_punishment_enabled', isPunishmentEnabled);

            // Show/Hide Edit Button based on toggle
            if (punishmentEditContainer) {
                punishmentEditContainer.style.display = isPunishmentEnabled ? 'block' : 'none';
            }
        });
    }

    // Edit Button Handlers
    if (editPunishmentsBtn) {
        editPunishmentsBtn.addEventListener('click', () => {
            if (customPunishmentsInline.classList.contains('hidden')) {
                customPunishmentsInline.classList.remove('hidden');
                customPunishmentsInput.value = activePunishments.join(', ');
                customPunishmentsInput.focus();
            } else {
                customPunishmentsInline.classList.add('hidden');
            }
        });

        savePunishmentsBtn.addEventListener('click', () => {
            const raw = customPunishmentsInput.value;
            const list = raw.split(',').map(p => p.trim()).filter(p => p.length > 0);

            if (list.length > 0) {
                activePunishments = list;
                if (saveSetting('kasap_custom_punishments', list)) alert(`${list.length} ceza kaydedildi!`);
            } else {
                if (confirm("Liste boş. Varsayılan cezalar kullanılsın mı?")) {
                    activePunishments = [...defaultPunishments];
                    if (saveSetting('kasap_custom_punishments', null)) alert('Varsayılan cezalar yüklendi.');
                } else {
                    return; // Do nothing
                }
            }

            customPunishmentsInline.classList.add('hidden');
            updatePunishmentButtonText();
        });

        cancelPunishmentsBtn.addEventListener('click', () => {
            customPunishmentsInline.classList.add('hidden');
        });
    }

    function updatePunishmentButtonText() {
        if (editPunishmentsBtn) editPunishmentsBtn.textContent = `✏️ Cezaları Düzenle (${activePunishments.length})`;
    }

    // Init text
    updatePunishmentButtonText();


    // 2. Punishment Wheel (Game Logic)
    const openPunishmentBtn = document.getElementById('open-punishment-btn');
    const punishmentPanel = document.getElementById('punishment-inline-panel'); // Changed ID
    const closePunishmentBtn = document.getElementById('close-punishment-btn');
    const spinWheelBtn = document.getElementById('spin-wheel-btn');
    const punishmentDisplay = document.getElementById('punishment-display');

    // Scope Toggles
    const scopeSingle = document.getElementById('scope-single');
    const scopeGroup = document.getElementById('scope-group');
    let isGroupPunishment = false;

    function closeWheel() {
        clearInterval(wheelTimer);
        punishmentPanel.classList.add('hidden');
        punishmentDisplay.textContent = '?';
        punishmentDisplay.classList.remove('spinning');
        punishmentDisplay.removeAttribute('aria-busy');
        spinWheelBtn.disabled = false;
        openPunishmentBtn.setAttribute('aria-expanded', 'false');
    }

    function setScope(group) {
        isGroupPunishment = group;
        scopeSingle.classList.toggle('active', !group);
        scopeGroup.classList.toggle('active', group);
        scopeSingle.setAttribute('aria-pressed', String(!group));
        scopeGroup.setAttribute('aria-pressed', String(group));
    }

    setScope(false);
    scopeSingle.addEventListener('click', () => setScope(false));
    scopeGroup.addEventListener('click', () => setScope(true));
    openPunishmentBtn.addEventListener('click', () => {
        if (!punishmentPanel.classList.contains('hidden')) return closeWheel();
        punishmentPanel.classList.remove('hidden');
        openPunishmentBtn.setAttribute('aria-expanded', 'true');
        scopeSingle.focus();
    });
    closePunishmentBtn.addEventListener('click', () => {
        closeWheel();
        openPunishmentBtn.focus();
    });
    spinWheelBtn.addEventListener('click', () => {
        if (spinWheelBtn.disabled) return;
        spinWheelBtn.disabled = true;
        punishmentDisplay.setAttribute('aria-busy', 'true');
        punishmentDisplay.classList.add('spinning');
        let ticks = reducedMotion.matches ? 1 : 20;
        wheelTimer = setInterval(() => {
            const choice = activePunishments[Math.floor(Math.random() * activePunishments.length)];
            if (--ticks > 0) {
                punishmentDisplay.textContent = choice;
                return;
            }
            clearInterval(wheelTimer);
            punishmentDisplay.classList.remove('spinning');
            spinWheelBtn.disabled = false;
            punishmentDisplay.textContent = (isGroupPunishment ? 'HERKES · ' : '') + choice;
            punishmentDisplay.removeAttribute('aria-busy');
            playClickSound();
        }, 100);
    });

    // Initial Render
    updateUI();
});
