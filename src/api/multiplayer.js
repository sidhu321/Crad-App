import { db } from './firebase';
import { collection, addDoc, onSnapshot, doc, updateDoc, getDoc } from 'firebase/firestore';

export const createRoom = async (hostUser) => {
  try {
    const roomRef = await addDoc(collection(db, 'rooms'), {
      hostId: hostUser.id,
      players: [{ ...hostUser, hand: [], visible: [], blind: [], status: 'online' }],
      gameState: 'waiting',
      createdAt: new Date(),
      turnIndex: 0,
      pile: [],
      deck: [], // This will be populated when game starts
    });
    return roomRef.id;
  } catch (error) {
    console.error('Error creating room:', error);
    return null;
  }
};

export const joinRoom = async (roomId, user) => {
  try {
    const roomRef = doc(db, 'rooms', roomId);
    const roomSnap = await getDoc(roomRef);
    if (roomSnap.exists()) {
      const roomData = roomSnap.data();
      if (roomData.players.length < 4) {
        const updatedPlayers = [...roomData.players, { ...user, hand: [], visible: [], blind: [], status: 'online' }];
        await updateDoc(roomRef, { players: updatedPlayers });
        return true;
      }
    }
    return false;
  } catch (error) {
    console.error('Error joining room:', error);
    return false;
  }
};

export const syncGameState = (roomId, onUpdate) => {
  const roomRef = doc(db, 'rooms', roomId);
  return onSnapshot(roomRef, (snapshot) => {
    if (snapshot.exists()) {
      onUpdate(snapshot.data());
    }
  });
};

export const updateMove = async (roomId, newState) => {
  try {
    const roomRef = doc(db, 'rooms', roomId);
    await updateDoc(roomRef, newState);
  } catch (error) {
    console.error('Error updating move:', error);
  }
};
