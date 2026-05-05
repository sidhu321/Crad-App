import { create } from 'zustand';
import { createDeck, shuffle, dealInitialCards, canPlayCard, checkSpecialEffect } from '../utils/gameEngine';

const useGameStore = create((set, get) => ({
  gameState: 'lobby', // lobby, playing, finished
  players: [],
  currentPlayerIndex: 0,
  deck: [],
  pile: [],
  specialRule: null,
  user: null,

  setUser: (user) => set({ user }),

  initGame: (playerNames) => {
    const deck = shuffle(createDeck());
    const initialPlayers = playerNames.map((name, index) => ({
      id: index,
      name,
      hand: [],
      visible: [],
      blind: [],
      isAI: index !== 0,
    }));

    const { newPlayers, newDeck } = dealInitialCards(initialPlayers, deck);

    set({
      players: newPlayers,
      deck: newDeck,
      pile: [],
      currentPlayerIndex: 0,
      gameState: 'playing',
      specialRule: null,
    });
  },

  playCard: (playerId, cardIndex, from = 'hand') => {
    const { players, pile, currentPlayerIndex, specialRule } = get();
    const player = players.find(p => p.id === playerId);
    
    if (playerId !== players[currentPlayerIndex].id) return false;

    let card;
    const newPlayers = [...players];
    const playerIdx = newPlayers.findIndex(p => p.id === playerId);

    if (from === 'hand') {
      card = newPlayers[playerIdx].hand[cardIndex];
    } else if (from === 'visible') {
      card = newPlayers[playerIdx].visible[cardIndex];
    } else if (from === 'blind') {
      card = newPlayers[playerIdx].blind[cardIndex];
    }

    if (canPlayCard(card, pile, specialRule)) {
      // Remove card from player
      if (from === 'hand') newPlayers[playerIdx].hand.splice(cardIndex, 1);
      else if (from === 'visible') newPlayers[playerIdx].visible.splice(cardIndex, 1);
      else if (from === 'blind') newPlayers[playerIdx].blind.splice(cardIndex, 1);

      // Add to pile
      const newPile = [...pile, card];
      
      // Check special effects
      const effect = checkSpecialEffect(card);
      let nextRule = effect === 'lower_than_7' ? 'lower_than_7' : null;
      let nextPlayerIndex = (currentPlayerIndex + 1) % players.length;

      if (effect === 'burn') {
        set({ pile: [], specialRule: null });
        // Player goes again
        nextPlayerIndex = currentPlayerIndex;
      } else if (effect === 'skip') {
        nextPlayerIndex = (nextPlayerIndex + 1) % players.length;
        set({ pile: newPile, specialRule: nextRule, currentPlayerIndex: nextPlayerIndex });
      } else {
        set({ pile: newPile, specialRule: nextRule, currentPlayerIndex: nextPlayerIndex });
      }

      // Draw card if hand < 3
      if (from === 'hand' && newPlayers[playerIdx].hand.length < 3 && get().deck.length > 0) {
        const newDeck = [...get().deck];
        const drawnCard = newDeck.pop();
        newPlayers[playerIdx].hand.push(drawnCard);
        set({ deck: newDeck });
      }

      set({ players: newPlayers });

      // Win detection
      if (newPlayers[playerIdx].hand.length === 0 && 
          newPlayers[playerIdx].visible.length === 0 && 
          newPlayers[playerIdx].blind.length === 0) {
        set({ gameState: 'finished' });
        alert(`Player ${newPlayers[playerIdx].name} Wins!`);
      }

      return true;
    } else {
      // Cannot play, must pick up pile
      const newPile = [];
      newPlayers[playerIdx].hand.push(...pile);
      set({ pile: newPile, players: newPlayers, currentPlayerIndex: (currentPlayerIndex + 1) % players.length });
      return false;
    }
  },

  pickUpPile: (playerId) => {
    const { players, pile, currentPlayerIndex } = get();
    const newPlayers = [...players];
    const playerIdx = newPlayers.findIndex(p => p.id === playerId);
    
    newPlayers[playerIdx].hand.push(...pile);
    set({
      pile: [],
      players: newPlayers,
      currentPlayerIndex: (currentPlayerIndex + 1) % players.length,
      specialRule: null
    });
  },

  performAITurn: () => {
    const { players, currentPlayerIndex, pile, specialRule, playCard, pickUpPile } = get();
    const aiPlayer = players[currentPlayerIndex];
    if (!aiPlayer || !aiPlayer.isAI) return;

    // AI logic: 
    // 1. Try Hand
    // 2. Try Visible (if hand empty)
    // 3. Try Blind (if visible empty)

    let moveMade = false;

    if (aiPlayer.hand.length > 0) {
      const validIndex = aiPlayer.hand.findIndex(card => canPlayCard(card, pile, specialRule));
      if (validIndex !== -1) {
        playCard(aiPlayer.id, validIndex, 'hand');
        moveMade = true;
      }
    } else if (aiPlayer.visible.length > 0) {
      const validIndex = aiPlayer.visible.findIndex(card => canPlayCard(card, pile, specialRule));
      if (validIndex !== -1) {
        playCard(aiPlayer.id, validIndex, 'visible');
        moveMade = true;
      }
    } else if (aiPlayer.blind.length > 0) {
      // Blind cards are random play
      const randomIndex = Math.floor(Math.random() * aiPlayer.blind.length);
      playCard(aiPlayer.id, randomIndex, 'blind');
      moveMade = true;
    }

    if (!moveMade) {
      pickUpPile(aiPlayer.id);
    }
  }
}));

export default useGameStore;
