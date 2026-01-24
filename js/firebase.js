import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAbF24L5DXqMDFxtLhq7C4CIa6yNwbu24",
  authDomain: "nex-one.firebaseapp.com",
  projectId: "nex-one",
  storageBucket: "nex-one.firebasestorage.app",
  messagingSenderId: "699617787988",
  appId: "1:699617787988:web:86d7684bb537aa6d78edc1"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
