import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Replace with your Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyCK5zPvbuRt4dNRsZ6_VcxxwlK_1rtRe1M",
  authDomain: "card-game-a79d3.firebaseapp.com",
  projectId: "card-game-a79d3",
  storageBucket: "card-game-a79d3.firebasestorage.app",
  messagingSenderId: "28061958667",
  appId: "1:28061958667:web:24cd5860ac6d6808bf3d0e",
  measurementId: "G-6KEF0X23K2"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
