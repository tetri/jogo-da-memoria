class MemoryGame {
  #board;
  #turnEl;
  #scoreEls;
  #nameEls;
  #p1El;
  #p2El;
  #overlay;
  #victoryMessage;
  #gridSelect;
  #cards = [];
  #flippedCards = [];
  #currentPlayer = 1;
  #scores = [0, 0];
  #totalPairs = 0;
  #matchedPairs = 0;
  #isLocked = false;
  #gridCols = 5;
  #gridRows = 4;

  static #ALL_EMOJIS = [
    '🐶', '🐱', '🐼', '🦊', '🐸', '🦁', '🐯', '🐰',
    '🐵', '🐻', '🐨', '🦄', '🐷', '🦋', '🐙',
  ];

  constructor() {
    this.#board = document.getElementById('board');
    this.#turnEl = document.getElementById('turn');
    this.#scoreEls = [
      document.getElementById('score1'),
      document.getElementById('score2'),
    ];
    this.#nameEls = [
      document.querySelector('#player1 .player__name'),
      document.querySelector('#player2 .player__name'),
    ];
    this.#p1El = document.getElementById('player1');
    this.#p2El = document.getElementById('player2');
    this.#overlay = document.getElementById('overlay');
    this.#victoryMessage = document.getElementById('victory-message');
    this.#gridSelect = document.getElementById('gridSize');

    this.#applyGridSize();
    this.#init();
  }

  #applyGridSize() {
    const val = this.#gridSelect.value;
    const [c, r] = val.split('x').map(Number);
    this.#gridCols = c;
    this.#gridRows = r;
  }

  #init() {
    this.#setupCards();
    this.#render();
    this.#attachEvents();
    this.#updateUI();
  }

  #setupCards() {
    const totalCards = this.#gridCols * this.#gridRows;
    const pairsNeeded = totalCards / 2;
    this.#totalPairs = pairsNeeded;

    const chosen = MemoryGame.#ALL_EMOJIS.slice(0, pairsNeeded);
    const deck = [...chosen, ...chosen];
    this.#shuffle(deck);

    this.#cards = deck.map((emoji, index) => ({
      id: index,
      emoji,
      isFlipped: false,
      isMatched: false,
    }));
  }

  #shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }

  #render() {
    this.#board.innerHTML = '';
    this.#board.style.gridTemplateColumns = `repeat(${this.#gridCols}, auto)`;

    this.#cards.forEach((card, index) => {
      const cardEl = document.createElement('div');
      cardEl.className = 'card';
      cardEl.dataset.index = index;
      cardEl.setAttribute('role', 'button');
      cardEl.setAttribute('tabindex', '0');
      cardEl.setAttribute('aria-label', 'Carta do jogo');

      const tilt = (Math.random() - 0.5) * 6;
      cardEl.style.setProperty('--tilt', `${tilt}deg`);

      cardEl.innerHTML = `
        <div class="card__inner">
          <div class="card__face card__face--front">${card.emoji}</div>
          <div class="card__face card__face--back">?</div>
        </div>
      `;

      this.#board.appendChild(cardEl);
    });
  }

  #getPlayerName(playerNum) {
    const name = this.#nameEls[playerNum - 1]?.textContent?.trim();
    return name || `Jogador ${playerNum}`;
  }

  #attachEvents() {
    this.#board.addEventListener('click', (e) => {
      const cardEl = e.target.closest('.card');
      if (cardEl) this.#handleCardClick(cardEl);
    });

    this.#board.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const cardEl = e.target.closest('.card');
        if (cardEl) this.#handleCardClick(cardEl);
      }
    });

    document.getElementById('restart').addEventListener('click', () => this.#reset());
    document.getElementById('playAgain').addEventListener('click', () => this.#reset());

    this.#gridSelect.addEventListener('change', () => this.#reset());

    this.#nameEls.forEach((el, i) => {
      el.addEventListener('blur', () => {
        if (!el.textContent.trim()) {
          el.textContent = `Jogador ${i + 1}`;
        }
        this.#updateUI();
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          el.blur();
        }
      });
    });
  }

  #handleCardClick(cardEl) {
    if (this.#isLocked) return;

    const index = parseInt(cardEl.dataset.index, 10);
    const card = this.#cards[index];

    if (card.isFlipped || card.isMatched) return;

    this.#flipCard(cardEl, card);
  }

  #flipCard(cardEl, card) {
    card.isFlipped = true;
    cardEl.classList.add('card--flipped');
    cardEl.setAttribute('aria-label', `Carta: ${card.emoji}`);

    this.#flippedCards.push({ cardEl, card });

    if (this.#flippedCards.length === 2) {
      this.#checkMatch();
    }
  }

  #checkMatch() {
    const [{ card: card1 }, { card: card2 }] = this.#flippedCards;
    this.#isLocked = true;

    if (card1.emoji === card2.emoji) {
      this.#handleMatch();
    } else {
      this.#handleMismatch();
    }
  }

  #handleMatch() {
    const [first, second] = this.#flippedCards;

    first.card.isMatched = true;
    second.card.isMatched = true;

    first.cardEl.classList.add('card--matched');
    second.cardEl.classList.add('card--matched');
    first.cardEl.removeAttribute('tabindex');
    second.cardEl.removeAttribute('tabindex');

    this.#scores[this.#currentPlayer - 1]++;
    this.#matchedPairs++;
    this.#flippedCards = [];
    this.#isLocked = false;
    this.#updateUI();

    if (this.#matchedPairs === this.#totalPairs) {
      this.#endGame();
    }
  }

  #handleMismatch() {
    setTimeout(() => {
      const [first, second] = this.#flippedCards;

      first.card.isFlipped = false;
      second.card.isFlipped = false;

      first.cardEl.classList.remove('card--flipped');
      second.cardEl.classList.remove('card--flipped');
      first.cardEl.setAttribute('aria-label', 'Carta do jogo');
      second.cardEl.setAttribute('aria-label', 'Carta do jogo');

      this.#flippedCards = [];
      this.#isLocked = false;

      this.#currentPlayer = this.#currentPlayer === 1 ? 2 : 1;
      this.#updateUI();
    }, 800);
  }

  #updateUI() {
    this.#scoreEls[0].textContent = this.#scores[0];
    this.#scoreEls[1].textContent = this.#scores[1];

    this.#p1El.classList.toggle('player--active', this.#currentPlayer === 1);
    this.#p2El.classList.toggle('player--active', this.#currentPlayer === 2);

    const name = this.#getPlayerName(this.#currentPlayer);
    this.#turnEl.textContent = `Vez de ${name}`;
  }

  #endGame() {
    const p1 = this.#scores[0];
    const p2 = this.#scores[1];
    const name1 = this.#getPlayerName(1);
    const name2 = this.#getPlayerName(2);

    let msg;
    if (p1 > p2) {
      msg = `${name1} venceu por ${p1} a ${p2}!`;
    } else if (p2 > p1) {
      msg = `${name2} venceu por ${p2} a ${p1}!`;
    } else {
      msg = `Empate! ${p1} a ${p2}`;
    }

    this.#victoryMessage.textContent = msg;
    this.#overlay.hidden = false;
    requestAnimationFrame(() => {
      this.#overlay.classList.add('overlay--visible');
    });
  }

  #reset() {
    this.#cards = [];
    this.#flippedCards = [];
    this.#currentPlayer = 1;
    this.#scores = [0, 0];
    this.#matchedPairs = 0;
    this.#isLocked = false;

    this.#overlay.classList.remove('overlay--visible');
    this.#overlay.hidden = true;

    this.#applyGridSize();
    this.#setupCards();
    this.#render();
    this.#updateUI();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new MemoryGame();
});
