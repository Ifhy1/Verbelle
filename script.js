const commonWords = ['cat', 'dog', 'bat', 'rat', 'hat', 'mat', 'sat', 'pat', 'fat', 'car', 'bar', 'tar', 'far', 'jar', 'war', 'art', 'ace', 'age', 'are', 'ate', 'ear', 'eat', 'era', 'tea', 'sea', 'pea', 'pan', 'can', 'man', 'fan', 'ran', 'tan', 'van', 'pen', 'ten', 'hen', 'den', 'men', 'pet', 'net', 'set', 'bet', 'get', 'let', 'met', 'wet', 'yet', 'pin', 'tin', 'bin', 'win', 'sin', 'pit', 'sit', 'bit', 'hit', 'kit', 'lit', 'wit', 'pot', 'hot', 'dot', 'got', 'lot', 'not', 'rot', 'cot', 'pun', 'run', 'sun', 'fun', 'gun', 'bun', 'nut', 'but', 'cut', 'gut', 'hut', 'put', 'rut', 'shut', 'care', 'dare', 'fare', 'hare', 'mare', 'rare', 'ware', 'bare', 'cake', 'bake', 'lake', 'make', 'take', 'wake', 'rake', 'sake', 'came', 'dame', 'fame', 'game', 'lame', 'name', 'same', 'tame', 'cane', 'lane', 'mane', 'pane', 'sane', 'vane', 'wane', 'bane', 'cape', 'gape', 'tape', 'case', 'base', 'vase', 'cave', 'gave', 'have', 'pave', 'rave', 'save', 'wave', 'gate', 'hate', 'late', 'mate', 'rate', 'date', 'fate', 'dice', 'lice', 'mice', 'nice', 'rice', 'vice', 'dime', 'lime', 'mime', 'time', 'dine', 'fine', 'line', 'mine', 'nine', 'pine', 'vine', 'wine', 'dire', 'fire', 'hire', 'mire', 'sire', 'tire', 'wire', 'bite', 'cite', 'kite', 'lite', 'mite', 'site', 'dive', 'five', 'hive', 'jive', 'live', 'code', 'mode', 'node', 'rode', 'bode', 'come', 'dome', 'home', 'nome', 'some', 'tome', 'bone', 'cone', 'done', 'gone', 'hone', 'lone', 'none', 'tone', 'zone', 'cope', 'dope', 'hope', 'mope', 'rope', 'pope', 'core', 'bore', 'fore', 'gore', 'lore', 'more', 'pore', 'sore', 'tore', 'wore', 'cove', 'dove', 'love', 'move', 'rove', 'wove', 'dote', 'mote', 'note', 'vote', 'cube', 'lube', 'tube', 'cure', 'lure', 'pure', 'sure', 'cute', 'jute', 'lute', 'mute', 'duke', 'juke', 'luke', 'nuke', 'puke', 'dune', 'june', 'rune', 'tune', 'dupe', 'bear', 'dear', 'fear', 'gear', 'hear', 'near', 'pear', 'rear', 'sear', 'tear', 'wear', 'year', 'bean', 'dean', 'jean', 'lean', 'mean', 'wean', 'beak', 'leak', 'peak', 'teak', 'weak', 'beam', 'ream', 'seam', 'team', 'beat', 'feat', 'heat', 'meat', 'neat', 'peat', 'seat', 'boar', 'soar', 'roar', 'boat', 'coat', 'goat', 'moat', 'toad', 'load', 'road', 'coal', 'foal', 'goal', 'soap', 'book', 'cook', 'hook', 'look', 'took', 'boom', 'doom', 'loom', 'room', 'zoom', 'boot', 'foot', 'hoot', 'loot', 'moot', 'root', 'toot', 'born', 'corn', 'horn', 'morn', 'torn', 'worn', 'tour', 'pour', 'four', 'your', 'bout', 'gout', 'pout', 'blue', 'clue', 'flue', 'glue', 'true', 'burg', 'turn', 'burn', 'crab', 'grab', 'cram', 'gram', 'tram', 'drag', 'flag', 'slag', 'snag', 'stag', 'swag', 'trap', 'wrap', 'strap', 'crate', 'grate', 'brain', 'train', 'grain', 'drain', 'strain', 'crane', 'plane', 'brake', 'snake', 'stare', 'spare', 'scare', 'share', 'brave', 'grave', 'shave', 'slave', 'trade', 'grade', 'shade', 'spade', 'blade', 'frame', 'shame', 'flame', 'blame', 'place', 'space', 'grace', 'trace', 'pride', 'bride', 'tribe', 'drive', 'prize', 'stone', 'clone', 'phone', 'throne', 'smoke', 'spoke', 'broke', 'stroke', 'store', 'shore', 'score', 'snore', 'globe', 'probe', 'flute', 'brute', 'plume', 'flume', 'prune'];

let gameState = {
letters: [],
currentWord: [],
foundWords: new Set(),
score: 0,
longestWord: 0
};

function generateLetters() {
const vowels = 'AEIOU';
const consonants = 'BCDFGHJKLMNPQRSTVWXYZ';
let letters = [];

for (let i = 0; i < 5; i++) {
letters.push(vowels[Math.floor(Math.random() * vowels.length)]);
}

for (let i = 0; i < 11; i++) {
letters.push(consonants[Math.floor(Math.random() * consonants.length)]);
}

return letters.sort(() => Math.random() - 0.5);
}

function renderLetters() {
const grid = document.getElementById('lettersGrid');
grid.innerHTML = '';

gameState.letters.forEach((letter, index) => {
const tile = document.createElement('div');
tile.className = 'letter-tile';
tile.textContent = letter;
tile.dataset.index = index;

if (gameState.currentWord.includes(index)) {
tile.classList.add('selected');
}

tile.onclick = () => selectLetter(index);
grid.appendChild(tile);
});
}

function selectLetter(index) {
if (gameState.currentWord.includes(index)) {
gameState.currentWord = gameState.currentWord.filter(i => i !== index);
} else {
gameState.currentWord.push(index);
}

updateDisplay();
}

function updateDisplay() {
const word = gameState.currentWord.map(i => gameState.letters[i]).join('');
document.getElementById('currentWord').textContent = word || '_';
renderLetters();
}

function clearWord() {
gameState.currentWord = [];
updateDisplay();
}

function submitWord() {
const word = gameState.currentWord.map(i => gameState.letters[i]).join('').toLowerCase();

if (word.length < 3) {
showMessage('Word must be at least 3 letters!', 'error');
return;
}

if (gameState.foundWords.has(word)) {
showMessage('Already found that word!', 'error');
return;
}

if (!commonWords.includes(word)) {
showMessage('Not a valid word!', 'error');
return;
}

gameState.foundWords.add(word);
const points = word.length * 10;
gameState.score += points;

if (word.length > gameState.longestWord) {
gameState.longestWord = word.length;
}

showMessage(`+${points} points!`, 'success');
updateStats();
addFoundWord(word);
clearWord();
}

function showMessage(text, type) {
const existing = document.querySelector('.message');
if (existing) existing.remove();

const msg = document.createElement('div');
msg.className = `message ${type}`;
msg.textContent = text;
document.body.appendChild(msg);

setTimeout(() => msg.remove(), 3000);
}

function updateStats() {
document.getElementById('score').textContent = gameState.score;
document.getElementById('wordCount').textContent = gameState.foundWords.size;
document.getElementById('longest').textContent = gameState.longestWord;
}

function addFoundWord(word) {
const wordList = document.getElementById('wordList');
const wordEl = document.createElement('div');
wordEl.className = 'found-word';
wordEl.textContent = word;
wordList.appendChild(wordEl);
}

function newGame() {
gameState = {
letters: generateLetters(),
currentWord: [],
foundWords: new Set(),
score: 0,
longestWord: 0
};

document.getElementById('wordList').innerHTML = '';
updateStats();
updateDisplay();
}

// Initialize game on load
newGame();
