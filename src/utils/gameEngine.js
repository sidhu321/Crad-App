export const SUITS = ['hearts', 'diamonds', 'clubs', 'spades'];
export const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

export const RANK_VALUES = {
  '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10,
  'J': 11, 'Q': 12, 'K': 13, 'A': 14
};

export const createDeck = () => {
  const deck = [];
  SUITS.forEach(suit => {
    RANKS.forEach(rank => {
      deck.push({
        id: `${rank}_of_${suit}`,
        rank,
        suit,
        value: RANK_VALUES[rank],
      });
    });
  });
  return deck;
};

export const shuffle = (deck) => {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const canPlayCard = (card, pile, specialRule = null) => {
  if (pile.length === 0) return true;
  
  const topCard = pile[pile.length - 1];
  
  // Special Cards
  if (card.rank === '2') return true; // 2 resets the pile
  if (card.rank === '10') return true; // 10 burns the pile
  
  if (specialRule === 'lower_than_7') {
    return card.value <= 7;
  }
  
  return card.value >= topCard.value;
};

export const checkSpecialEffect = (card) => {
  if (card.rank === '10') return 'burn';
  if (card.rank === '2') return 'reset';
  if (card.rank === '7') return 'lower_than_7';
  if (card.rank === '8') return 'skip';
  return null;
};

export const dealInitialCards = (players, deck) => {
  const newDeck = [...deck];
  const newPlayers = players.map(player => {
    return {
      ...player,
      blind: newDeck.splice(0, 3),
      visible: newDeck.splice(0, 3),
      hand: newDeck.splice(0, 3),
    };
  });
  return { newPlayers, newDeck };
};
