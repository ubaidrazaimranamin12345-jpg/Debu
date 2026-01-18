
import { auth, googleProvider } from '../config/firebase.js';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
    onAuthStateChanged,
    sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// DOM Elements
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const googleLoginBtn = document.getElementById('google-login');
const googleSignupBtn = document.getElementById('google-signup');
const logoutBtn = document.getElementById('logout-btn');
const forgotPasswordBtn = document.getElementById('forgot-password');
const guestLoginBtn = document.getElementById('guest-login');

// Helper: Show Error
const showError = (message) => {
    alert(message); // Simple alert for now, can be improved
};

// Signup Logic
if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const name = document.getElementById('name').value;

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            // Optional: Update profile with name
            // await updateProfile(userCredential.user, { displayName: name });
            console.log("User signed up:", userCredential.user);
            window.location.href = 'dashboard.html';
        } catch (error) {
            showError(error.message);
        }
    });
}

// Login Logic
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        try {
            await signInWithEmailAndPassword(auth, email, password);
            window.location.href = 'dashboard.html';
        } catch (error) {
            showError(error.message);
        }
    });
}

// Google Auth Logic
const handleGoogleAuth = async () => {
    try {
        await signInWithPopup(auth, googleProvider);
        window.location.href = 'dashboard.html';
    } catch (error) {
        showError(error.message);
    }
};

if (googleLoginBtn) googleLoginBtn.addEventListener('click', handleGoogleAuth);
if (googleSignupBtn) googleSignupBtn.addEventListener('click', handleGoogleAuth);

// Guest Login
if (guestLoginBtn) {
    guestLoginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        // Just redirect to home for now, or dashboard with limited access?
        // Let's redirect to dashboard but maybe not as a logged in user?
        // Actually, "Guest" usually means no auth. Let's redirect to dashboard
        // but dashboard might kick them out if we enforce auth.
        // For this demo, let's just go to index.html (Home)
        window.location.href = 'index.html';
    });
}

// Forgot Password
if (forgotPasswordBtn) {
    forgotPasswordBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        const email = prompt("Enter your email address:");
        if (email) {
            try {
                await sendPasswordResetEmail(auth, email);
                alert("Password reset email sent!");
            } catch (error) {
                showError(error.message);
            }
        }
    });
}

// Logout Logic
if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
        try {
            await signOut(auth);
            window.location.href = 'login.html';
        } catch (error) {
            showError(error.message);
        }
    });
}

// Auth State Observer
onAuthStateChanged(auth, (user) => {
    const isAuthPage = window.location.pathname.includes('login.html') || window.location.pathname.includes('signup.html');
    const isDashboard = window.location.pathname.includes('dashboard.html');

    if (user) {
        // User is signed in
        if (isAuthPage) {
            window.location.href = 'dashboard.html';
        }

        // Populate dashboard info if on dashboard
        if (isDashboard) {
            const nameElem = document.getElementById('user-name');
            const emailElem = document.getElementById('user-email');
            if (nameElem) nameElem.textContent = user.displayName || user.email.split('@')[0];
            if (emailElem) emailElem.textContent = user.email;
        }
    } else {
        // User is signed out
        if (isDashboard) {
            window.location.href = 'login.html';
        }
    }
});
