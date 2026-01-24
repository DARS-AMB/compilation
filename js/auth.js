import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// 🔥 TU CONFIG DE FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyAbf24L5DXqMDFxtLhQ7C4CIa6yNwbu24",
  authDomain: "nex-one.firebaseapp.com",
  projectId: "nex-one",
  storageBucket: "nex-one.firebasestorage.app",
  messagingSenderId: "699617787988",
  appId: "1:699617787988:web:86d7684bb537aa6d78edc1"
};

// Init
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Botón login
document.getElementById("loginBtn").addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      console.log("Login OK:", userCredential.user.email);

      // 👉 redirección provisional
      window.location.href = "dashboard.html";
    })
    .catch((error) => {
      alert("Error: " + error.message);
      console.error(error);
    });
});
