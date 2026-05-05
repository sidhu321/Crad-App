// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
// import { Users, User, Hash, Trophy, History, Settings } from 'lucide-react-native';
// import useGameStore from '../store/useGameStore';

// const LobbyScreen = ({ navigation }) => {
//   const user = useGameStore(state => state.user);
//   const initGame = useGameStore(state => state.initGame);

//   const startSinglePlayer = () => {
//     initGame([user.name, 'AI Bot 1', 'AI Bot 2']);
//     navigation.navigate('Game');
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.header}>
//         <View>
//           <Text style={styles.welcome}>Welcome back,</Text>
//           <Text style={styles.userName}>{user.name}</Text>
//         </View>
//         <View style={styles.coinBadge}>
//           <Text style={styles.coins}>💰 {user.coins}</Text>
//         </View>
//       </View>

//       <ScrollView contentContainerStyle={styles.scrollContent}>
//         <Text style={styles.sectionTitle}>Game Modes</Text>

//         <TouchableOpacity style={styles.modeCard} onPress={startSinglePlayer}>
//           <View style={[styles.iconContainer, { backgroundColor: '#4ecc71' }]}>
//             <User color="#fff" size={32} />
//           </View>
//           <View style={styles.modeInfo}>
//             <Text style={styles.modeTitle}>Single Player</Text>
//             <Text style={styles.modeDesc}>Practice against AI bots</Text>
//           </View>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.modeCard}>
//           <View style={[styles.iconContainer, { backgroundColor: '#3498db' }]}>
//             <Users color="#fff" size={32} />
//           </View>
//           <View style={styles.modeInfo}>
//             <Text style={styles.modeTitle}>Online Match</Text>
//             <Text style={styles.modeDesc}>Play with random players</Text>
//           </View>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.modeCard}>
//           <View style={[styles.iconContainer, { backgroundColor: '#9b59b6' }]}>
//             <Hash color="#fff" size={32} />
//           </View>
//           <View style={styles.modeInfo}>
//             <Text style={styles.modeTitle}>Private Room</Text>
//             <Text style={styles.modeDesc}>Invite your friends</Text>
//           </View>
//         </TouchableOpacity>

//         <View style={styles.statsRow}>
//           <TouchableOpacity style={styles.statBox}>
//             <Trophy color="#f1c40f" size={24} />
//             <Text style={styles.statLabel}>Leaderboard</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.statBox}>
//             <History color="#e67e22" size={24} />
//             <Text style={styles.statLabel}>History</Text>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>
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
//     padding: 20,
//     marginTop: 20,
//   },
//   welcome: {
//     color: '#fff',
//     opacity: 0.6,
//     fontSize: 16,
//   },
//   userName: {
//     color: '#fff',
//     fontSize: 24,
//     fontWeight: 'bold',
//   },
//   coinBadge: {
//     backgroundColor: '#16213e',
//     paddingHorizontal: 15,
//     paddingVertical: 8,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: '#e94560',
//   },
//   coins: {
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   scrollContent: {
//     padding: 20,
//   },
//   sectionTitle: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     opacity: 0.8,
//   },
//   modeCard: {
//     backgroundColor: '#16213e',
//     borderRadius: 20,
//     padding: 20,
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 15,
//     borderWidth: 1,
//     borderColor: '#0f3460',
//   },
//   iconContainer: {
//     width: 60,
//     height: 60,
//     borderRadius: 15,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modeInfo: {
//     marginLeft: 20,
//   },
//   modeTitle: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   modeDesc: {
//     color: '#fff',
//     opacity: 0.5,
//     fontSize: 14,
//     marginTop: 4,
//   },
//   statsRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 20,
//   },
//   statBox: {
//     backgroundColor: '#16213e',
//     flex: 0.48,
//     borderRadius: 20,
//     padding: 20,
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#0f3460',
//   },
//   statLabel: {
//     color: '#fff',
//     marginTop: 10,
//     fontWeight: '500',
//   }
// });

// export default LobbyScreen;

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import useGameStore from '../store/useGameStore';

const LobbyScreen = ({ navigation }) => {
  const user = useGameStore(state => state.user);
  const initGame = useGameStore(state => state.initGame);

  const startSinglePlayer = () => {
    initGame([user.name, 'AI Bot 1', 'AI Bot 2']);
    navigation.navigate('Game');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>Welcome back,</Text>
          <Text style={styles.userName}>{user.name}</Text>
        </View>
        <View style={styles.coinBadge}>
          <Text style={styles.coins}>💰 {user.coins}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>Game Modes</Text>

        {/* Single Player */}
        <TouchableOpacity style={styles.modeCard} onPress={startSinglePlayer}>
          <View style={[styles.iconContainer, { backgroundColor: '#4ecc71' }]}>
            <Feather name="user" color="#fff" size={32} />
          </View>
          <View style={styles.modeInfo}>
            <Text style={styles.modeTitle}>Single Player</Text>
            <Text style={styles.modeDesc}>Practice against AI bots</Text>
          </View>
        </TouchableOpacity>

        {/* Online */}
        <TouchableOpacity style={styles.modeCard}>
          <View style={[styles.iconContainer, { backgroundColor: '#3498db' }]}>
            <Feather name="users" color="#fff" size={32} />
          </View>
          <View style={styles.modeInfo}>
            <Text style={styles.modeTitle}>Online Match</Text>
            <Text style={styles.modeDesc}>Play with random players</Text>
          </View>
        </TouchableOpacity>

        {/* Private */}
        <TouchableOpacity style={styles.modeCard}>
          <View style={[styles.iconContainer, { backgroundColor: '#9b59b6' }]}>
            <Feather name="hash" color="#fff" size={32} />
          </View>
          <View style={styles.modeInfo}>
            <Text style={styles.modeTitle}>Private Room</Text>
            <Text style={styles.modeDesc}>Invite your friends</Text>
          </View>
        </TouchableOpacity>

        {/* Stats */}
        <View style={styles.statsRow}>
          <TouchableOpacity style={styles.statBox}>
            <Feather name="award" color="#f1c40f" size={24} />
            <Text style={styles.statLabel}>Leaderboard</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.statBox}>
            <Feather name="clock" color="#e67e22" size={24} />
            <Text style={styles.statLabel}>History</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
    padding: 20,
    marginTop: 20,
  },
  welcome: {
    color: '#fff',
    opacity: 0.6,
    fontSize: 16,
  },
  userName: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  coinBadge: {
    backgroundColor: '#16213e',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e94560',
  },
  coins: {
    color: '#fff',
    fontWeight: 'bold',
  },
  scrollContent: {
    padding: 20,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    opacity: 0.8,
  },
  modeCard: {
    backgroundColor: '#16213e',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#0f3460',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modeInfo: {
    marginLeft: 20,
  },
  modeTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modeDesc: {
    color: '#fff',
    opacity: 0.5,
    fontSize: 14,
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  statBox: {
    backgroundColor: '#16213e',
    flex: 0.48,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#0f3460',
  },
  statLabel: {
    color: '#fff',
    marginTop: 10,
    fontWeight: '500',
  },
});

export default LobbyScreen;