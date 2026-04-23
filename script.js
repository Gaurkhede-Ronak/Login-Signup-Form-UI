import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { 
    getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    sendPasswordResetEmail 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAWrAk-DJ6w4w1oT4ldQF26cexvXJbtGhE",
  authDomain: "dailyshop-85fd5.firebaseapp.com",
  projectId: "dailyshop-85fd5",
  storageBucket: "dailyshop-85fd5.firebasestorage.app",
  messagingSenderId: "475624629092",
  appId: "1:475624629092:web:32ae3102e7202cffb69071",
  measurementId: "G-53N5X3KEXK"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// --- LOGIN FUNCTION (Sirf Message dikhayega) ---
window.login = async function() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");

    if (!email || !password) {
        message.innerText = "Enter email and password!";
        message.style.color = "red";
        return;
    }

    try {
        await signInWithEmailAndPassword(auth, email, password);
        localStorage.setItem("loggedInUser", email);
        
        // Success Message
        message.innerText = "Login Successful! 🎉";
        message.style.color = "lightgreen";
        
        // Redirect line ko humne hata diya hai taaki page change na ho
    } catch (error) {
        message.innerText = "Invalid credentials! Check your email/password.";
        message.style.color = "red";
    }
};

// --- SIGNUP FUNCTION ---
window.signup = async function() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");

    if (!email || !password) {
        message.innerText = "Please fill all fields!";
        message.style.color = "red";
        return;
    }

    try {
        await createUserWithEmailAndPassword(auth, email, password);
        message.innerText = "Account Created! Redirecting to Login...";
        message.style.color = "lightgreen";
        
        setTimeout(() => { window.location.href = "index.html"; }, 2000);
    } catch (error) {
        message.innerText = error.message;
        message.style.color = "red";
    }
};

// --- RESET PASSWORD FUNCTION ---
window.resetPassword = async function() {
    let email = document.getElementById("email").value;
    let message = document.getElementById("message");

    if (!email) {
        message.innerText = "Please enter your email!";
        message.style.color = "red";
        return;
    }

    try {
        await sendPasswordResetEmail(auth, email);
        message.innerText = "Reset Password! Redirecting to Login Page...";
        message.style.color = "lightgreen";
        
        // Reset ke baad Login page par automatic redirect
        setTimeout(() => { window.location.href = "index.html"; }, 2500);
    } catch (error) {
        message.innerText = "User not found!";
        message.style.color = "red";
    }
};