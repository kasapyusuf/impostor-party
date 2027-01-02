const { test } = require('node:test');
const assert = require('node:assert/strict');
const { playerName, limit, deal, advance, savedList } = require('../rules.js');

test('names normalize whitespace and Turkish case, including decomposed letters', () => {
    assert.equal(playerName('  Ada   Su  ', []).name, 'Ada Su');
    for (const name of [' ', '\u200b', 'çiğdem', 'ÇİĞDEM', 'ÇI\u0307ĞDEM', 'Çiğ\u200bdem']) {
        assert.ok(playerName(name, ['Çiğdem']).error);
    }
    assert.ok(playerName('Ada\u202E12', []).error);
    assert.ok(playerName('Ada\u200B', []).error);
    assert.ok(playerName('ışık', ['Işık']).error);
    assert.ok(playerName('Ada', Array(15).fill('Can')).error);
});

test('limits apply at each group size and invalid deals fail immediately', () => {
    assert.deepEqual([2, 3, 4, 5, 9, 10, 15, 16].map(limit), [0, 1, 1, 2, 2, 3, 3, 0]);
    assert.throws(() => deal(['a', 'b', 'c'], 2), RangeError);
});

test('deals preserve seat order and always choose distinct impostors', () => {
    for (let n = 3; n <= 15; n++) {
        const players = Array.from({ length: n }, (_, i) => String(i));
        for (let count = 1; count <= limit(n); count++) {
            const roles = deal(players, count, () => 0);
            assert.deepEqual(roles.map(role => role.name), players);
            assert.equal(roles.filter(role => role.type === 'imposter').length, count);
        }
    }
});

test('late taps cannot reveal a card during handoff or while outside the game', () => {
    const actions = ['next', 'reveal', 'reveal', 'next', 'reveal', 'next', 'ready'];
    let phase = 'hidden';
    assert.deepEqual(actions.map(action => phase = advance(phase, action)),
        ['hidden', 'revealed', 'revealed', 'passing', 'passing', 'passing', 'hidden']);
    assert.equal(advance('setup', 'reveal'), 'setup');
    assert.equal(advance('discussion', 'next'), 'discussion');
});

test('invalid data falls back without discarding valid entries', () => {
    for (const raw of [null, '{', '[null,0," "]', '[]']) {
        assert.deepEqual(savedList(raw, ['default']), ['default']);
    }
    assert.deepEqual(savedList('["ada",2,""]'), ['ada']);
});
