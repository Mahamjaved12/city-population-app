// firebase.js
let db = null;

if (typeof window !== "undefined") {
  const { initializeApp, getApps } = require("firebase/app");
  const { getFirestore } = require("firebase/firestore");

  const firebaseConfig = {
    apiKey: "AIzaSyAS6R4b22UBNhrjEBQK6l07_bNXGv8xm-E",
    authDomain:"city-population-app-83b7d.firebaseapp.com",
    projectId: "city-population-app-83b7d",
    storageBucket: "city-population-app-83b7d.firebasestorage.app",
    messagingSenderId:"912717920378",
    appId: "1:912717920378:web:60410f232cf2439276e3c3",
  };

  const app =
    getApps().length === 0
      ? initializeApp(firebaseConfig)
      : getApps()[0];

  db = getFirestore(app);
}

export { db };