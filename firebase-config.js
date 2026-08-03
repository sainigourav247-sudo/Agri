// 1. Go to your Firebase project → Project settings → General →
//    "Your apps" → the </> (web) icon → register an app.
// 2. Firebase shows you a config object — copy it and paste it below,
//    replacing everything inside the {} of firebaseConfig.
// 3. It's normal/expected for these values to be public in your GitHub
//    repo — Firebase web apps are secured by Firestore Security Rules
//    (see the README), not by hiding this config.

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
