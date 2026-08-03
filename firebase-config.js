// 1. Go to your Firebase project → Project settings → General →
//    "Your apps" → the </> (web) icon → register an app.
// 2. Firebase shows you a config object — copy it and paste it below,
//    replacing everything inside the {} of firebaseConfig.
// 3. It's normal/expected for these values to be public in your GitHub
//    repo — Firebase web apps are secured by Firestore Security Rules
//    (see the README), not by hiding this config.

const firebaseConfig = {
  apiKey: AIzaSyARx2iPmDAhboeWs58-62vQiSu0ILS1A7I"
  authDomain: "agriculture-19c96.firebaseapp.com",
  projectId: "agriculture-19c96",
  storageBucket: "agriculture-19c96.firebasestorage.app",
  messagingSenderId: "699349264562"
  appId: "1:699349264562:web:e155e0696beacbeef201ab"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
