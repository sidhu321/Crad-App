// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';

// const Card = ({ card, onPress, style, disabled, isFaceDown }) => {
//   const animatedStyle = useAnimatedStyle(() => {
//     return {
//       transform: [{ scale: withSpring(disabled ? 1 : 1.05) }],
//     };
//   });

//   if (isFaceDown) {
//     return (
//       <View style={[styles.card, styles.faceDown, style]}>
//         <View style={styles.pattern} />
//       </View>
//     );
//   }

//   const color = card.suit === 'hearts' || card.suit === 'diamonds' ? '#e94560' : '#fff';

//   return (
//     <Animated.View style={[animatedStyle]}>
//       <TouchableOpacity 
//         onPress={onPress} 
//         disabled={disabled}
//         style={[styles.card, style]}
//       >
//         <Text style={[styles.rank, { color }]}>{card.rank}</Text>
//         <Text style={[styles.suit, { color }]}>{getSuitIcon(card.suit)}</Text>
//       </TouchableOpacity>
//     </Animated.View>
//   );
// };

// const getSuitIcon = (suit) => {
//   switch (suit) {
//     case 'hearts': return '♥️';
//     case 'diamonds': return '♦️';
//     case 'clubs': return '♣️';
//     case 'spades': return '♠️';
//     default: return '';
//   }
// };

// const styles = StyleSheet.create({
//   card: {
//     width: 60,
//     height: 90,
//     backgroundColor: '#16213e',
//     borderRadius: 8,
//     borderWidth: 2,
//     borderColor: '#0f3460',
//     padding: 5,
//     justifyContent: 'space-between',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.3,
//     shadowRadius: 4,
//     elevation: 5,
//   },
//   faceDown: {
//     backgroundColor: '#e94560',
//     borderColor: '#fff',
//   },
//   pattern: {
//     flex: 1,
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.3)',
//     borderRadius: 4,
//   },
//   rank: {
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   suit: {
//     fontSize: 24,
//     alignSelf: 'center',
//   }
// });

// export default Card;
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const Card = ({ card, onPress, style, disabled, isFaceDown }) => {

  // 🔹 Face down card
  if (isFaceDown) {
    return (
      <View style={[styles.card, styles.faceDown, style]}>
        <View style={styles.pattern} />
      </View>
    );
  }

  // 🔹 Card color logic
  const color =
    card?.suit === 'hearts' || card?.suit === 'diamonds'
      ? '#e94560'
      : '#ffffff';

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.card,
        style,
        !disabled && styles.activeCard, // slight zoom effect
      ]}
    >
      <Text style={[styles.rank, { color }]}>
        {card?.rank}
      </Text>

      <Text style={[styles.suit, { color }]}>
        {getSuitIcon(card?.suit)}
      </Text>
    </TouchableOpacity>
  );
};

// 🔹 Suit icons
const getSuitIcon = (suit) => {
  switch (suit) {
    case 'hearts':
      return '♥️';
    case 'diamonds':
      return '♦️';
    case 'clubs':
      return '♣️';
    case 'spades':
      return '♠️';
    default:
      return '';
  }
};

const styles = StyleSheet.create({
  card: {
    width: 60,
    height: 90,
    backgroundColor: '#16213e',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#0f3460',
    padding: 6,
    justifyContent: 'space-between',
    elevation: 5,
  },

  activeCard: {
    transform: [{ scale: 1.05 }],
  },

  faceDown: {
    backgroundColor: '#e94560',
    borderColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  pattern: {
    width: '80%',
    height: '80%',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    borderRadius: 6,
  },

  rank: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  suit: {
    fontSize: 24,
    textAlign: 'center',
  },
});

export default Card;