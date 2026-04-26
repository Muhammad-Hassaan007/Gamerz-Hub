import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDdB9-_WLhUlY2FDUbA6RehYVbD-D7mRRo",
    authDomain: "gamerzhub-70f8c.firebaseapp.com",
    projectId: "gamerzhub-70f8c",
    storageBucket: "gamerzhub-70f8c.firebasestorage.app",
    messagingSenderId: "923430318517",
    appId: "1:923430318517:web:d8aeb3db74864fc13c69fc"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);