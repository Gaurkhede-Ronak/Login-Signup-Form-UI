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