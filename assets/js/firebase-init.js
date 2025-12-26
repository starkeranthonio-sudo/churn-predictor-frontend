// ========================================
// CONFIGURATION FIREBASE
// ========================================

// ⚠️ REMPLACE PAR TON VRAI firebaseConfig !
const firebaseConfig = {
  apiKey: "AIzaSyCgRBWbFno98twkSey1hxY-1p8b_6lGjl8",
  authDomain: "churn-predictor-hackathon.firebaseapp.com",
  projectId: "churn-predictor-hackathon",
  storageBucket: "churn-predictor-hackathon.firebasestorage.app",
  messagingSenderId: "553140385034",
  appId: "1:553140385034:web:fa42f35095619601f536f3"
};

// Initialisation Firebase
firebase.initializeApp(firebaseConfig);

// Services Firebase
const auth = firebase.auth();
const db = firebase.firestore();

// Export pour utilisation globale
window.firebaseAuth = auth;
window.firebaseDB = db;

console.log('✅ Firebase initialisé');