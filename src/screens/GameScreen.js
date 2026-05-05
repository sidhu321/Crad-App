// import React from 'react';
// import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
// import { ArrowLeft, RotateCcw } from 'lucide-react-native';
// import useGameStore from '../store/useGameStore';
// import Card from '../components/Card';

// const GameScreen = ({ navigation }) => {
//   const { players, pile, currentPlayerIndex, specialRule, playCard, pickUpPile, deck, performAITurn } = useGameStore();
//   const player = players[0]; // Local player is always index 0 for now
//   const isMyTurn = currentPlayerIndex === 0;

//   React.useEffect(() => {
//     if (players[currentPlayerIndex]?.isAI) {
//       const timer = setTimeout(() => {
//         performAITurn();
//       }, 1500);
//       return () => clearTimeout(timer);
//     }
//   }, [currentPlayerIndex, players]);

//   const handlePlayCard = (index, from) => {
//     if (!isMyTurn) return;
//     playCard(player.id, index, from);
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <ArrowLeft color="#fff" size={24} />
//         </TouchableOpacity>
//         <Text style={styles.statusText}>
//           {isMyTurn ? "Your Turn" : `${players[currentPlayerIndex]?.name}'s Turn`}
//         </Text>
//         <TouchableOpacity onPress={() => useGameStore.getState().initGame([player.name, 'AI 1', 'AI 2'])}>
//           <RotateCcw color="#fff" size={24} />
//         </TouchableOpacity>
//       </View>

//       {/* Opponents (Simplified) */}
//       <View style={styles.opponentsArea}>
//         {players.slice(1).map((opp, idx) => (
//           <View key={idx} style={styles.opponent}>
//             <View style={styles.avatar}><Text style={styles.avatarText}>{opp.name[0]}</Text></View>
//             <Text style={styles.oppName}>{opp.name}</Text>
//             <Text style={styles.oppCardCount}>{opp.hand.length} cards</Text>
//           </View>
//         ))}
//       </View>

//       {/* Game Table (Pile & Deck) */}
//       <View style={styles.tableArea}>
//         <View style={styles.deckInfo}>
//           <Card isFaceDown={true} style={styles.deckCard} />
//           <Text style={styles.deckCount}>{deck.length}</Text>
//         </View>

//         <View style={styles.pileContainer}>
//           {pile.length > 0 ? (
//             <Card card={pile[pile.length - 1]} disabled={true} />
//           ) : (
//             <View style={styles.emptyPile}>
//               <Text style={styles.emptyPileText}>Play any card</Text>
//             </View>
//           )}
//           {specialRule && (
//             <View style={styles.ruleBadge}>
//               <Text style={styles.ruleText}>Rule: {specialRule.replace('_', ' ')}</Text>
//             </View>
//           )}
//         </View>

//         <TouchableOpacity 
//           style={styles.pickUpButton} 
//           onPress={() => pickUpPile(player.id)}
//           disabled={!isMyTurn || pile.length === 0}
//         >
//           <Text style={styles.pickUpText}>Pick Up Pile</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Player Area */}
//       <View style={styles.playerArea}>
//         {/* Blind & Visible Cards */}
//         <View style={styles.staticCardsRow}>
//           {player.blind.map((_, i) => (
//             <View key={`static-${i}`} style={styles.staticCardGroup}>
//               <Card isFaceDown={true} style={styles.blindCard} />
//               {player.visible[i] && (
//                 <Card 
//                   card={player.visible[i]} 
//                   style={styles.visibleCard} 
//                   onPress={() => player.hand.length === 0 && handlePlayCard(i, 'visible')}
//                   disabled={player.hand.length > 0}
//                 />
//               )}
//             </View>
//           ))}
//         </View>

//         {/* Hand Cards */}
//         <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.handContainer}>
//           {player.hand.map((card, index) => (
//             <Card 
//               key={card.id} 
//               card={card} 
//               style={styles.handCard}
//               onPress={() => handlePlayCard(index, 'hand')}
//             />
//           ))}
//         </ScrollView>
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#1a1a2e',
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 15,
//   },
//   statusText: {
//     color: '#e94560',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   opponentsArea: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     padding: 10,
//   },
//   opponent: {
//     alignItems: 'center',
//   },
//   avatar: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     backgroundColor: '#16213e',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#e94560',
//   },
//   avatarText: {
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   oppName: {
//     color: '#fff',
//     fontSize: 12,
//     marginTop: 4,
//   },
//   oppCardCount: {
//     color: '#fff',
//     opacity: 0.5,
//     fontSize: 10,
//   },
//   tableArea: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   deckInfo: {
//     position: 'absolute',
//     left: 40,
//     alignItems: 'center',
//   },
//   deckCard: {
//     width: 50,
//     height: 75,
//   },
//   deckCount: {
//     color: '#fff',
//     marginTop: 5,
//     fontWeight: 'bold',
//   },
//   pileContainer: {
//     width: 100,
//     height: 150,
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.1)',
//     borderRadius: 15,
//   },
//   emptyPile: {
//     width: 60,
//     height: 90,
//     borderRadius: 8,
//     borderStyle: 'dashed',
//     borderWidth: 2,
//     borderColor: 'rgba(255,255,255,0.2)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   emptyPileText: {
//     color: '#fff',
//     opacity: 0.3,
//     fontSize: 10,
//     textAlign: 'center',
//   },
//   ruleBadge: {
//     backgroundColor: '#e94560',
//     paddingHorizontal: 10,
//     paddingVertical: 4,
//     borderRadius: 10,
//     marginTop: 10,
//   },
//   ruleText: {
//     color: '#fff',
//     fontSize: 12,
//     fontWeight: 'bold',
//   },
//   pickUpButton: {
//     marginTop: 20,
//     backgroundColor: '#16213e',
//     paddingHorizontal: 20,
//     paddingVertical: 10,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: '#e94560',
//   },
//   pickUpText: {
//     color: '#e94560',
//     fontWeight: 'bold',
//   },
//   playerArea: {
//     height: 250,
//     backgroundColor: 'rgba(22, 33, 62, 0.5)',
//     borderTopLeftRadius: 30,
//     borderTopRightRadius: 30,
//     padding: 20,
//   },
//   staticCardsRow: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     marginBottom: 20,
//   },
//   staticCardGroup: {
//     width: 60,
//     height: 90,
//     marginHorizontal: 10,
//   },
//   blindCard: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//   },
//   visibleCard: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//   },
//   handContainer: {
//     paddingBottom: 10,
//     alignItems: 'center',
//   },
//   handCard: {
//     marginHorizontal: 5,
//   },
// });

// export default GameScreen;

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import useGameStore from '../store/useGameStore';
import Card from '../components/Card';

const GameScreen = ({ navigation }) => {
  const {
    players,
    pile,
    currentPlayerIndex,
    specialRule,
    playCard,
    pickUpPile,
    deck,
    performAITurn,
  } = useGameStore();

  const player = players[0];
  const isMyTurn = currentPlayerIndex === 0;

  React.useEffect(() => {
    if (players[currentPlayerIndex]?.isAI) {
      const timer = setTimeout(() => {
        performAITurn();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [currentPlayerIndex, players]);

  const handlePlayCard = (index, from) => {
    if (!isMyTurn) return;
    playCard(player.id, index, from);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" color="#fff" size={24} />
        </TouchableOpacity>

        <Text style={styles.statusText}>
          {isMyTurn
            ? 'Your Turn'
            : `${players[currentPlayerIndex]?.name}'s Turn`}
        </Text>

        <TouchableOpacity
          onPress={() =>
            useGameStore
              .getState()
              .initGame([player.name, 'AI 1', 'AI 2'])
          }
        >
          <Feather name="rotate-ccw" color="#fff" size={24} />
        </TouchableOpacity>
      </View>

      {/* Opponents */}
      <View style={styles.opponentsArea}>
        {players.slice(1).map((opp, idx) => (
          <View key={idx} style={styles.opponent}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{opp.name[0]}</Text>
            </View>
            <Text style={styles.oppName}>{opp.name}</Text>
            <Text style={styles.oppCardCount}>
              {opp.hand.length} cards
            </Text>
          </View>
        ))}
      </View>

      {/* Table */}
      <View style={styles.tableArea}>
        <View style={styles.deckInfo}>
          <Card isFaceDown={true} style={styles.deckCard} />
          <Text style={styles.deckCount}>{deck.length}</Text>
        </View>

        <View style={styles.pileContainer}>
          {pile.length > 0 ? (
            <Card card={pile[pile.length - 1]} disabled />
          ) : (
            <View style={styles.emptyPile}>
              <Text style={styles.emptyPileText}>
                Play any card
              </Text>
            </View>
          )}

          {specialRule && (
            <View style={styles.ruleBadge}>
              <Text style={styles.ruleText}>
                Rule: {specialRule.replace('_', ' ')}
              </Text>
            </View>
          )}
        </View>

        <TouchableOpacity
          style={styles.pickUpButton}
          onPress={() => pickUpPile(player.id)}
          disabled={!isMyTurn || pile.length === 0}
        >
          <Text style={styles.pickUpText}>Pick Up Pile</Text>
        </TouchableOpacity>
      </View>

      {/* Player Area */}
      <View style={styles.playerArea}>
        {/* Blind + Visible */}
        <View style={styles.staticCardsRow}>
          {player.blind.map((_, i) => (
            <View key={`static-${i}`} style={styles.staticCardGroup}>
              <Card isFaceDown style={styles.blindCard} />

              {player.visible[i] && (
                <Card
                  card={player.visible[i]}
                  style={styles.visibleCard}
                  onPress={() =>
                    player.hand.length === 0 &&
                    handlePlayCard(i, 'visible')
                  }
                  disabled={player.hand.length > 0}
                />
              )}
            </View>
          ))}
        </View>

        {/* Hand */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.handContainer}
        >
          {player.hand.map((card, index) => (
            <Card
              key={card.id}
              card={card}
              style={styles.handCard}
              onPress={() => handlePlayCard(index, 'hand')}
            />
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
  },
  statusText: {
    color: '#e94560',
    fontSize: 18,
    fontWeight: 'bold',
  },
  opponentsArea: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
  },
  opponent: {
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#16213e',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e94560',
  },
  avatarText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  oppName: {
    color: '#fff',
    fontSize: 12,
    marginTop: 4,
  },
  oppCardCount: {
    color: '#fff',
    opacity: 0.5,
    fontSize: 10,
  },
  tableArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deckInfo: {
    position: 'absolute',
    left: 40,
    alignItems: 'center',
  },
  deckCard: {
    width: 50,
    height: 75,
  },
  deckCount: {
    color: '#fff',
    marginTop: 5,
    fontWeight: 'bold',
  },
  pileContainer: {
    width: 100,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 15,
  },
  emptyPile: {
    width: 60,
    height: 90,
    borderRadius: 8,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyPileText: {
    color: '#fff',
    opacity: 0.3,
    fontSize: 10,
    textAlign: 'center',
  },
  ruleBadge: {
    backgroundColor: '#e94560',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    marginTop: 10,
  },
  ruleText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  pickUpButton: {
    marginTop: 20,
    backgroundColor: '#16213e',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e94560',
  },
  pickUpText: {
    color: '#e94560',
    fontWeight: 'bold',
  },
  playerArea: {
    height: 250,
    backgroundColor: 'rgba(22, 33, 62, 0.5)',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
  },
  staticCardsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  staticCardGroup: {
    width: 60,
    height: 90,
    marginHorizontal: 10,
  },
  blindCard: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  visibleCard: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  handContainer: {
    paddingBottom: 10,
    alignItems: 'center',
  },
  handCard: {
    marginHorizontal: 5,
  },
});

export default GameScreen;