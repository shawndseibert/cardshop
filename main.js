const rarityBrackets = [
    { name: "common", count: 50, weight: 70 },
    { name: "uncommon", count: 20, weight: 20 },
    { name: "rare", count: 15, weight: 7 },
    { name: "ultra rare", count: 10, weight: 2 },
    { name: "legendary", count: 4, weight: 0.8 },
    { name: "mythic", count: 0, weight: 0.2 }
];

const uniqueNames = [
    "Toilet","Toilet Paper","Poop","Plunger","Fart Cloud","Laughing Emoji","Pizza Slice","Hot Dog","Banana Peel","Rubber Duck",
    "Dancing Man","Dancing Woman","Clown","Alien","Ghost","Zombie","Robot","Unicorn","Mermaid","Vampire",
    "Wizard","Nerd","Party Hat","Birthday Cake","Ice Cream","Donut","Cupcake","Cookie","Candy","Lollipop",
    "Hamburger","French Fries","Taco","Burrito","Avocado","Broccoli","Carrot","Eggplant","Peach Butt","Watermelon",
    "Pineapple","Apple","Grapes","Strawberry","Cherry","Kiwi","Coconut","Lemon","Orange","Blueberry",
    "Sushi","Ramen","Spaghetti","Meatball","Steak","Chicken Leg","Shrimp","Fish","Crab","Octopus",
    "Dog","Cat","Mouse","Hamster","Rabbit","Pig","Cow","Horse","Sheep","Goat",
    "Monkey","Gorilla","Panda","Koala","Tiger","Lion","Bear","Frog","Turtle","Snake",
    "Dragon","Crocodile","Shark","Whale","Dolphin","Penguin","Owl","Eagle","Parrot","Peacock",
    "Snail","Butterfly","Bee","Ladybug","Spider","Ant","Scorpion","Mosquito","Fly","Worm"
];
const uniqueEmojis = [
    "🚽","🧻","💩","🪠","💨","😂","🍕","🌭","🍌","🦆",
    "🕺","💃","🤡","👽","👻","🧟","🤖","🦄","🧜‍♀️","🧛‍♂️",
    "🧙‍♂️","🤓","🥳","🎂","🍦","🍩","🧁","🍪","🍬","🍭",
    "🍔","🍟","🌮","🌯","🥑","🥦","🥕","🍆","🍑","🍉",
    "🍍","🍎","🍇","🍓","🍒","🥝","🥥","🍋","🍊","🫐",
    "🍣","🍜","🍝","🍖","🥩","🍗","🦐","🐟","🦀","🐙",
    "🐶","🐱","🐭","🐹","🐰","🐷","🐮","🐴","🐑","🐐",
    "🐒","🦍","🐼","🐨","🐯","🦁","🐻","🐸","🐢","🐍",
    "🐉","🐊","🦈","🐋","🐬","🐧","🦉","🦅","🦜","🦚",
    "🐌","🦋","🐝","🐞","🕷️","🐜","🦂","🦟","🪰","🪱"
];

const cards = [];
let cardIndex = 0;
let rarityIndex = 0;
rarityBrackets.forEach(bracket => {
    for (let i = 0; i < bracket.count; i++) {
        cards.push({
            name: uniqueNames[cardIndex % uniqueNames.length],
            rarity: bracket.name,
            emoji: uniqueEmojis[cardIndex % uniqueEmojis.length],
            popularity: Math.floor(Math.random() * 10) + 1
        });
        cardIndex++;
    }
});
// Add the 100th card: one of one
cards.push({
    name: "The One of One Card #100",
    rarity: "one of one",
    emoji: "💎",
    popularity: 10
});

// Calculate card value based on rarity and popularity
function getCardValue(card) {
    if (card.rarity === 'one of one') return 1000000;
    if (card.rarity === 'common') return 1;
    if (card.rarity === 'uncommon') return 10;
    if (card.rarity === 'rare') return 100;
    if (card.rarity === 'ultra rare') return 1000;
    if (card.rarity === 'legendary') return 10000;
    if (card.rarity === 'mythic') return 100000;
    return 1;
}

// LocalStorage helpers
function saveStats() {
    localStorage.setItem('cardGameStats', JSON.stringify({
        playerMoney,
        history,
        cardCounts,
        collectedCards: Array.from(collectedCards)
    }));
}

function loadStats() {
    const stats = localStorage.getItem('cardGameStats');
    if (!stats) return;
    try {
        const data = JSON.parse(stats);
        playerMoney = data.playerMoney ?? 1;
        history = Array.isArray(data.history) ? data.history : [];
        cardCounts = typeof data.cardCounts === 'object' ? data.cardCounts : {};
        collectedCards = new Set(data.collectedCards ?? []);
    } catch {}
}

const rarityWeights = {
    'common': 70,
    'uncommon': 20,
    'rare': 7,
    'ultra rare': 2,
    'legendary': 0.8,
    'mythic': 0.2,
    'one of one': 0.01
};

function getRandomCard() {
    // Weighted random selection
    const pool = [];
    cards.forEach(card => {
        for (let i = 0; i < rarityWeights[card.rarity]; i++) {
            pool.push(card);
        }
    });
    return pool[Math.floor(Math.random() * pool.length)];
}

const unwrapBtn = document.getElementById('unwrap-btn');
const cardDisplay = document.getElementById('card-display');
const historyDiv = document.getElementById('history');

let history = [];
let cardCounts = {};
let collectedCards = new Set();
const moneyDisplay = document.getElementById('money-display');
let playerMoney = 1;

// Load stats from localStorage if available
loadStats();
updateMoneyDisplay();

const showCollectionBtn = document.getElementById('show-collection-btn');
const collectionModal = document.getElementById('collection-modal');
const closeCollectionBtn = document.getElementById('close-collection-btn');
const collectionList = document.getElementById('collection-list');

// Style close button as a red square with centered white X
closeCollectionBtn.textContent = '✖';
closeCollectionBtn.style.position = 'absolute';
closeCollectionBtn.style.top = '16px';
closeCollectionBtn.style.right = '16px';
closeCollectionBtn.style.background = '#e53935';
closeCollectionBtn.style.color = '#fff';
closeCollectionBtn.style.border = 'none';
closeCollectionBtn.style.borderRadius = '0';
closeCollectionBtn.style.width = '32px';
closeCollectionBtn.style.height = '32px';
closeCollectionBtn.style.fontSize = '1.2em';
closeCollectionBtn.style.fontWeight = 'bold';
closeCollectionBtn.style.display = 'block';
closeCollectionBtn.style.textAlign = 'center';
closeCollectionBtn.style.lineHeight = '32px';

// Hamburger menu logic
const hamburgerIcon = document.querySelector('.hamburger-icon');
const hamburgerDropdown = document.querySelector('.hamburger-dropdown');
const newGameBtn = document.getElementById('new-game-btn');

function toggleHamburgerMenu() {
    if (hamburgerDropdown.style.display === 'none' || !hamburgerDropdown.style.display) {
        hamburgerDropdown.style.display = 'flex';
    } else {
        hamburgerDropdown.style.display = 'none';
    }
}

hamburgerIcon.addEventListener('click', toggleHamburgerMenu);
hamburgerIcon.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        toggleHamburgerMenu();
    }
});
document.addEventListener('click', function(e) {
    if (autoUnwrapActive) return;
    if (!hamburgerIcon.contains(e.target) && !hamburgerDropdown.contains(e.target)) {
        hamburgerDropdown.style.display = 'none';
    }
});

// New game button logic
newGameBtn.addEventListener('click', function() {
    // Reset game state
    playerMoney = 1;
    history = [];
    cardCounts = {};
    collectedCards = new Set();
    autoUnwrapActive = false;
    if (typeof autoUnwrapInterval !== 'undefined' && autoUnwrapInterval) {
        clearInterval(autoUnwrapInterval);
        autoUnwrapInterval = null;
    }
    updateAutoUnwrapBtn();
    cardDisplay.innerHTML = '';
    historyDiv.innerHTML = '';
    hamburgerDropdown.style.display = 'none';
});
closeCollectionBtn.style.padding = '0';
closeCollectionBtn.style.cursor = 'pointer';

showCollectionBtn.addEventListener('click', () => {
    renderCollection();
    collectionModal.style.display = 'flex';
    closeCollectionBtn.style.display = 'block';
});

closeCollectionBtn.addEventListener('click', () => {
    collectionModal.style.display = 'none';
});

collectionModal.addEventListener('mousedown', function(e) {
    if (e.target === collectionModal) {
        collectionModal.style.display = 'none';
    }
});

function renderCollection() {
    collectionList.innerHTML = cards.map((card, idx) => {
        const revealed = typeof collectedCards !== 'undefined' && collectedCards.has(card.name);
        const sellValue = getCardValue(card);
        const streetValue = sellValue * 2;
        const canBuy = !revealed && playerMoney >= streetValue;
        return `<div style="margin-bottom:1em; display:flex; align-items:center;">
            <span style="font-size:2em; margin-right:0.5em;">${revealed ? card.emoji : '❓'}</span>
            <span style="font-weight:bold;">${revealed ? card.name : 'Unknown Card'}</span>
            <span style="margin-left:1em; color:#0ff; font-weight:bold;">Value: $${streetValue}</span>
            <span style="margin-left:1em; color:#0ff; font-weight:bold;">${revealed && cardCounts[card.name] > 1 ? `x${cardCounts[card.name]}` : ''}</span>
            <span style="flex:1;"></span>
            <button class="sell-btn" style="margin-left:1em;" onclick="buyCard('${card.name}')" title="Buy" ${revealed ? 'disabled' : (playerMoney < streetValue ? 'disabled' : '')}>
                <span role="img" aria-label="Buy">🛒</span>
            </button>
        </div>`;
    }).join('');
    checkWin();
}

window.buyCard = function(cardName) {
    const card = cards.find(c => c.name === cardName);
    if (!card) return;
    const sellValue = getCardValue(card);
    const streetValue = sellValue * 2;
    if (playerMoney < streetValue) return;
    playerMoney -= streetValue;
    addToCollection(card);
    card.value = sellValue;
    cardCounts[card.name] = (cardCounts[card.name] || 0) + 1;
    card.count = cardCounts[card.name];
    // Add to history if new, else update count
    if (!history.find(c => c.name === card.name)) {
        history.unshift(card);
    } else {
        const idx = history.findIndex(c => c.name === card.name);
        if (idx !== -1) history[idx].count = card.count;
    }
    renderCollection();
    renderHistory();
    updateMoneyDisplay();
    saveStats();
}

unwrapBtn.addEventListener('click', () => {
    if (playerMoney < 1) {
        cardDisplay.innerHTML = '<div style="color:red; font-weight:bold;">Not enough money to unwrap a card!</div>';
        return;
    }
    playerMoney -= 1;
    const card = getRandomCard();
    const value = getCardValue(card);
    card.value = value;
    // Update count
    cardCounts[card.name] = (cardCounts[card.name] || 0) + 1;
    card.count = cardCounts[card.name];
    addToCollection(card);
    cardDisplay.innerHTML = `
        <div class="card-frame ${card.rarity}">
            <div class="card-emoji">${card.emoji}</div>
            <div class="card-name">${card.name}</div>
            <div class="card-rarity">${card.rarity.toUpperCase()}</div>
        </div>
    `;
    cardDisplay.className = '';
    // Only add to history if new
    if (!history.find(c => c.name === card.name)) {
        history.unshift(card);
    } else {
        // Update count for existing card in history
        const idx = history.findIndex(c => c.name === card.name);
        if (idx !== -1) history[idx].count = card.count;
    }
    renderHistory();
    updateMoneyDisplay();
    saveStats();
});

function renderHistory() {
    // Sort history by rarity weight ascending (rarest first)
    const rarityOrder = {
        'one of one': 0,
        'mythic': 1,
        'legendary': 2,
        'ultra rare': 3,
        'rare': 4,
        'uncommon': 5,
        'common': 6
    };
    const sortedHistory = [...history].sort((a, b) => rarityOrder[a.rarity] - rarityOrder[b.rarity]);
    historyDiv.innerHTML =
        `<button class="sell-btn" style="margin-bottom:1em;" onclick="sellAllCards()">Sell All</button>` +
        sortedHistory.map((c, i) =>
            `<div class="history-entry">
                <span style="font-size:1.2em;">${c.emoji}</span> ${c.name} <span style="color:${c.rarity==='ultra'?'gold':c.rarity==='rare'?'#4a90e2':'#aaa'}">(${c.rarity})</span> <span style="color:#0f0;">$${c.value}</span> <span style="color:#0ff; font-weight:bold;">${c.count > 1 ? `x${c.count}` : ''}</span>
                <button class="sell-btn" onclick="sellCard(${history.indexOf(c)})" title="Sell"><span role="img" aria-label="Sell">🛒</span></button>
            </div>`
        ).join('');
    saveStats();
}

function updateMoneyDisplay() {
    moneyDisplay.textContent = `Money: $${playerMoney}`;
}

window.sellCard = function(index) {
    const card = history[index];
    if (!card) return;
    playerMoney += card.value;
    // Decrement count
    if (cardCounts[card.name]) {
        cardCounts[card.name]--;
        card.count = cardCounts[card.name];
    }
    // Remove from history if count is zero
    if (card.count <= 0) {
        history.splice(index, 1);
    } else {
        history[index].count = card.count;
    }
    renderHistory();
    updateMoneyDisplay();
    saveStats();
}

window.sellAllCards = function() {
    let total = 0;
    history.forEach(card => {
        if (cardCounts[card.name]) {
            total += card.value * card.count;
            cardCounts[card.name] = 0;
        }
    });
    playerMoney += total;
    history = [];
    renderHistory();
    updateMoneyDisplay();
    saveStats();
}

// Secret debug menu
const debugMenu = document.createElement('div');
debugMenu.style.position = 'fixed';
debugMenu.style.top = '40px';
debugMenu.style.right = '40px';
debugMenu.style.background = '#222';
debugMenu.style.color = '#fff';
debugMenu.style.padding = '1em';
debugMenu.style.border = '2px solid #e53935';
debugMenu.style.zIndex = '9999';
debugMenu.style.display = 'none';
debugMenu.style.borderRadius = '8px';
debugMenu.innerHTML = `<strong>Debug Menu</strong><br>
<button id="unlock-all-btn" style="margin-top:1em; background:#e53935; color:#fff; border:none; padding:0.5em 1em; border-radius:4px; cursor:pointer;">Unlock All Cards</button><br>
<button id="unlock-all-except-100-btn" style="margin-top:1em; background:#e53935; color:#fff; border:none; padding:0.5em 1em; border-radius:4px; cursor:pointer;">Unlock All Except #100</button><br>
<button id="give-money-btn" style="margin-top:1em; background:#4caf50; color:#fff; border:none; padding:0.5em 1em; border-radius:4px; cursor:pointer;">Give $100,000,000</button>`;
document.body.appendChild(debugMenu);

document.addEventListener('keydown', function(e) {
    if (e.key === '`') {
        debugMenu.style.display = debugMenu.style.display === 'none' ? 'block' : 'none';
    }
});

document.getElementById('unlock-all-btn').onclick = function() {
    cards.forEach(card => {
        collectedCards.add(card.name);
        cardCounts[card.name] = (cardCounts[card.name] || 0) + 1;
    });
    renderCollection();
    renderHistory();
    updateMoneyDisplay();
};

document.getElementById('unlock-all-except-100-btn').onclick = function() {
    cards.forEach((card, idx) => {
        if (idx !== cards.length - 1) {
            collectedCards.add(card.name);
            cardCounts[card.name] = (cardCounts[card.name] || 0) + 1;
        }
    });
    renderCollection();
    renderHistory();
    updateMoneyDisplay();
};

document.getElementById('give-money-btn').onclick = function() {
    playerMoney += 100000000;
    updateMoneyDisplay();
};

// Win popup
const winPopup = document.createElement('div');
winPopup.style.position = 'fixed';
winPopup.style.top = '0';
winPopup.style.left = '0';
winPopup.style.width = '100vw';
winPopup.style.height = '100vh';
winPopup.style.background = 'rgba(0,0,0,0.8)';
winPopup.style.display = 'none';
winPopup.style.zIndex = '10000';
winPopup.style.justifyContent = 'center';
winPopup.style.alignItems = 'center';
winPopup.innerHTML = `<div style="background:#222; color:#fff; padding:2em; border-radius:16px; text-align:center; max-width:90vw;">
    <h2>Congratulations!</h2>
    <p>You collected all the cards and won the game!</p>
    <button id="win-new-game-btn" style="margin-top:1em; background:#e53935; color:#fff; border:none; padding:0.75em 2em; border-radius:8px; font-size:1.2em; cursor:pointer;">Play New Game</button>
</div>`;
document.body.appendChild(winPopup);

document.getElementById('win-new-game-btn').onclick = function() {
    // Reset game state
    history = [];
    cardCounts = {};
    collectedCards = new Set();
    playerMoney = 1;
    autoUnwrapActive = false;
    if (typeof autoUnwrapInterval !== 'undefined' && autoUnwrapInterval) {
        clearInterval(autoUnwrapInterval);
        autoUnwrapInterval = null;
    }
    autoUnwrapSpeed = 1;
    autoUnwrapDelay = 600;
    autoUnwrapUpgradeCost = 10;
    updateAutoUnwrapBtn();
    winPopup.style.display = 'none';
    renderCollection();
    renderHistory();
    updateMoneyDisplay();
};

function checkWin() {
    if (collectedCards.size === cards.length) {
        winPopup.style.display = 'flex';
    }
}

// New card unlock popup
const unlockPopup = document.createElement('div');
unlockPopup.style.position = 'fixed';
unlockPopup.style.top = '0';
unlockPopup.style.left = '0';
unlockPopup.style.width = '100vw';
unlockPopup.style.height = '100vh';
unlockPopup.style.display = 'none';
unlockPopup.style.zIndex = '10001';
unlockPopup.style.justifyContent = 'center';
unlockPopup.style.alignItems = 'center';
document.body.appendChild(unlockPopup);

function showUnlockPopup(card) {
    let glowColor = '#fff';
    switch(card.rarity) {
        case 'common': glowColor = '#888'; break;
        case 'uncommon': glowColor = '#4caf50'; break;
        case 'rare': glowColor = '#4a90e2'; break;
        case 'ultra rare': glowColor = 'gold'; break;
        case 'legendary': glowColor = '#e53935'; break;
        case 'mythic': glowColor = '#9c27b0'; break;
        case 'one of one': glowColor = '#00fff7'; break;
    }
    unlockPopup.innerHTML = `<div style="position:relative; background:rgba(0,0,0,0.85); padding:2em; border-radius:24px; text-align:center; box-shadow:0 0 40px 20px ${glowColor}; max-width:90vw;">
        <button id='close-unlock-popup' style='position:absolute; top:16px; right:16px; background:#e53935; color:#fff; border:none; border-radius:0; width:32px; height:32px; font-size:1.2em; font-weight:bold; text-align:center; line-height:32px; cursor:pointer;'>✖</button>
        <div style="font-size:4em; margin-bottom:0.5em;">${card.emoji}</div>
        <div style="font-size:2em; font-weight:bold; margin-bottom:0.5em; color:${glowColor};">${card.name}</div>
        <div style="font-size:1.2em; color:${glowColor};">${card.rarity.toUpperCase()}</div>
        <div style="margin-top:1em; color:#fff;">New card unlocked!</div>
    </div>`;
    unlockPopup.style.display = 'flex';
    document.getElementById('close-unlock-popup').onclick = function(e) {
        unlockPopup.style.display = 'none';
        e.stopPropagation();
        // Resume auto unwrap if active
        if (autoUnwrapActive && autoUnwrapInterval === null) {
            autoUnwrapInterval = setInterval(() => {
                if (unlockPopup.style.display === 'flex') return;
                if (playerMoney < 1) return;
                let opened = 0;
                for (let i = 0; i < autoUnwrapSpeed; i++) {
                    if (playerMoney < 1) break;
                    unwrapBtn.click();
                    opened++;
                }
                if (opened > 0) {
                    renderHistory();
                    updateMoneyDisplay();
                }
            }, autoUnwrapDelay);
        }
        // Show end game popup if all cards are collected
        if (collectedCards.size === cards.length) {
            winPopup.style.display = 'flex';
        }
    };
    // Pause auto unwrap while popup is open
    if (autoUnwrapActive && autoUnwrapInterval) {
        clearInterval(autoUnwrapInterval);
        autoUnwrapInterval = null;
    }
}

// Auto unwrap button
const autoUnwrapBtn = document.createElement('button');
autoUnwrapBtn.textContent = 'Auto Unwrap';
autoUnwrapBtn.className = 'sell-btn';
autoUnwrapBtn.style.marginBottom = '1em';
autoUnwrapBtn.style.marginLeft = '1em';
autoUnwrapBtn.style.background = '#4caf50';
autoUnwrapBtn.style.color = '#fff';
autoUnwrapBtn.style.border = 'none';
autoUnwrapBtn.style.borderRadius = '4px';
autoUnwrapBtn.style.padding = '0.5em 1em';
autoUnwrapBtn.style.cursor = 'pointer';
autoUnwrapBtn.style.display = 'block';
autoUnwrapBtn.style.margin = '1em auto';
autoUnwrapBtn.style.textAlign = 'center';
autoUnwrapBtn.style.width = 'fit-content';
autoUnwrapBtn.style.alignSelf = 'center';

let autoUnwrapActive = false;
let autoUnwrapInterval = null;
let autoUnwrapSpeed = 1; // cards per tick
let autoUnwrapDelay = 600; // ms (start slow)
let autoUnwrapUpgradeCost = 10;

function updateAutoUnwrapBtn() {
    autoUnwrapBtn.textContent = autoUnwrapActive ? `Stop Auto (${autoUnwrapSpeed}x)` : `Auto Unwrap (${autoUnwrapSpeed}x)`;
    autoUnwrapUpgradeBtn.textContent = `Upgrade Speed ($${autoUnwrapUpgradeCost})`;
}

const autoUnwrapUpgradeBtn = document.createElement('button');
autoUnwrapUpgradeBtn.className = 'sell-btn';
autoUnwrapUpgradeBtn.style.background = '#e53935';
autoUnwrapUpgradeBtn.style.color = '#fff';
autoUnwrapUpgradeBtn.style.border = 'none';
autoUnwrapUpgradeBtn.style.borderRadius = '4px';
autoUnwrapUpgradeBtn.style.padding = '0.5em 1em';
autoUnwrapUpgradeBtn.style.cursor = 'pointer';
autoUnwrapUpgradeBtn.style.display = 'block';
autoUnwrapUpgradeBtn.style.margin = '0.5em auto';
autoUnwrapUpgradeBtn.style.textAlign = 'center';
autoUnwrapUpgradeBtn.style.width = 'fit-content';

autoUnwrapUpgradeBtn.onclick = function() {
    if (playerMoney >= autoUnwrapUpgradeCost) {
        playerMoney -= autoUnwrapUpgradeCost;
        autoUnwrapSpeed += 2;
        autoUnwrapUpgradeCost = Math.floor(autoUnwrapUpgradeCost * 2);
        // Decrease delay as cost increases, min 100ms at $5000+
        if (autoUnwrapUpgradeCost >= 5000) {
            autoUnwrapDelay = 100;
        } else {
            // Linear decrease: 600ms to 100ms as cost goes from 10 to 5000
            autoUnwrapDelay = Math.max(100, 600 - Math.floor((autoUnwrapUpgradeCost - 10) * (500 / 4990)));
        }
        updateAutoUnwrapBtn();
        updateMoneyDisplay();
        if (autoUnwrapActive) {
            clearInterval(autoUnwrapInterval);
            autoUnwrapInterval = setInterval(() => {
                if (unlockPopup.style.display === 'flex') return;
                if (playerMoney < 1) return;
                let opened = 0;
                for (let i = 0; i < autoUnwrapSpeed; i++) {
                    if (playerMoney < 1) break;
                    unwrapBtn.click();
                    opened++;
                }
                if (opened > 0) {
                    renderHistory();
                    updateMoneyDisplay();
                }
            }, autoUnwrapDelay);
        }
    }
};

updateAutoUnwrapBtn();

// Insert both buttons below unwrapBtn
unwrapBtn.parentNode.insertBefore(autoUnwrapBtn, unwrapBtn.nextSibling);
unwrapBtn.parentNode.insertBefore(autoUnwrapUpgradeBtn, autoUnwrapBtn.nextSibling);

autoUnwrapBtn.onclick = function() {
    if (autoUnwrapActive) {
        autoUnwrapActive = false;
        updateAutoUnwrapBtn();
        clearInterval(autoUnwrapInterval);
        autoUnwrapInterval = null;
    } else {
        autoUnwrapActive = true;
        updateAutoUnwrapBtn();
        autoUnwrapInterval = setInterval(() => {
            if (unlockPopup.style.display === 'flex') return; // Pause if unlock popup is open
            if (playerMoney < 1) return;
            let opened = 0;
            for (let i = 0; i < autoUnwrapSpeed; i++) {
                if (playerMoney < 1) break;
                unwrapBtn.click();
                opened++;
            }
            if (opened > 0) {
                renderHistory();
                updateMoneyDisplay();
            }
        }, autoUnwrapDelay);
    }
};

// When unlock popup closes, resume auto unwrap if active
function showUnlockPopup(card) {
    let glowColor = '#fff';
    switch(card.rarity) {
        case 'common': glowColor = '#888'; break;
        case 'uncommon': glowColor = '#4caf50'; break;
        case 'rare': glowColor = '#4a90e2'; break;
        case 'ultra rare': glowColor = 'gold'; break;
        case 'legendary': glowColor = '#e53935'; break;
        case 'mythic': glowColor = '#9c27b0'; break;
        case 'one of one': glowColor = '#00fff7'; break;
    }
    unlockPopup.innerHTML = `<div style="position:relative; background:rgba(0,0,0,0.85); padding:2em; border-radius:24px; text-align:center; box-shadow:0 0 40px 20px ${glowColor}; max-width:90vw;">
        <button id='close-unlock-popup' style='position:absolute; top:16px; right:16px; background:#e53935; color:#fff; border:none; border-radius:0; width:32px; height:32px; font-size:1.2em; font-weight:bold; text-align:center; line-height:32px; cursor:pointer;'>✖</button>
        <div style="font-size:4em; margin-bottom:0.5em;">${card.emoji}</div>
        <div style="font-size:2em; font-weight:bold; margin-bottom:0.5em; color:${glowColor};">${card.name}</div>
        <div style="font-size:1.2em; color:${glowColor};">${card.rarity.toUpperCase()}</div>
        <div style="margin-top:1em; color:#fff;">New card unlocked!</div>
    </div>`;
    unlockPopup.style.display = 'flex';
    document.getElementById('close-unlock-popup').onclick = function(e) {
        unlockPopup.style.display = 'none';
        e.stopPropagation();
        // Resume auto unwrap if active
        if (autoUnwrapActive && autoUnwrapInterval === null) {
            autoUnwrapInterval = setInterval(() => {
                if (unlockPopup.style.display === 'flex') return;
                if (playerMoney < 1) return;
                let opened = 0;
                for (let i = 0; i < autoUnwrapSpeed; i++) {
                    if (playerMoney < 1) break;
                    unwrapBtn.click();
                    opened++;
                }
                if (opened > 0) {
                    renderHistory();
                    updateMoneyDisplay();
                }
            }, autoUnwrapDelay);
        }
        // Show end game popup if all cards are collected
        if (collectedCards.size === cards.length) {
            winPopup.style.display = 'flex';
        }
    };
    // Pause auto unwrap while popup is open
    if (autoUnwrapActive && autoUnwrapInterval) {
        clearInterval(autoUnwrapInterval);
        autoUnwrapInterval = null;
    }
}

// Show unlock popup when a new card is collected
function addToCollection(card) {
    if (!collectedCards.has(card.name)) {
        collectedCards.add(card.name);
        showUnlockPopup(card);
    }
}
