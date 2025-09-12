// This file can be used for interactive JavaScript features.

document.addEventListener('DOMContentLoaded', () => {
    const authModal = document.getElementById('authModal');
    const closeButton = document.querySelector('.close-button');
    const loginButtonNav = document.querySelector('.auth-buttons .btn-secondary');
    const signUpButtonNav = document.querySelector('.auth-buttons .btn-primary');
    const showSignUpLink = document.getElementById('showSignUp');
    const showLoginLink = document.getElementById('showLogin');
    const loginForm = document.getElementById('loginForm');
    const signUpForm = document.getElementById('signUpForm');
    const loginEmailInput = document.getElementById('loginEmail');
    const loginPasswordInput = document.getElementById('loginPassword');
    const loginSubmitButton = document.getElementById('loginButton');
    const signUpEmailInput = document.getElementById('signUpEmail');
    const signUpPasswordInput = document.getElementById('signUpPassword');
    const signUpSubmitButton = document.getElementById('signUpButton');
    const logoutButton = document.getElementById('logoutButton');

    // Functions to open and close modal
    function openModal() {
        authModal.style.display = 'flex';
    }

    function closeModal() {
        authModal.style.display = 'none';
    }

    // Event listeners for modal
    loginButtonNav.addEventListener('click', () => {
        openModal();
        loginForm.style.display = 'block';
        signUpForm.style.display = 'none';
    });

    signUpButtonNav.addEventListener('click', () => {
        openModal();
        loginForm.style.display = 'none';
        signUpForm.style.display = 'block';
    });

    closeButton.addEventListener('click', closeModal);

    window.addEventListener('click', (event) => {
        if (event.target == authModal) {
            closeModal();
        }
    });

    showSignUpLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginForm.style.display = 'none';
        signUpForm.style.display = 'block';
    });

    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginForm.style.display = 'block';
        signUpForm.style.display = 'none';
    });

    // Firebase Authentication
    signUpSubmitButton.addEventListener('click', () => {
        const email = signUpEmailInput.value;
        const password = signUpPasswordInput.value;
        firebase.auth().createUserWithEmailAndPassword(email, password)
            .then((userCredential) => {
                // Signed in 
                const user = userCredential.user;
                alert('Successfully signed up and logged in!');
                closeModal();
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                alert(`Error signing up: ${errorMessage}`);
            });
    });

    loginSubmitButton.addEventListener('click', () => {
        const email = loginEmailInput.value;
        const password = loginPasswordInput.value;
        firebase.auth().signInWithEmailAndPassword(email, password)
            .then((userCredential) => {
                // Signed in
                const user = userCredential.user;
                alert('Successfully logged in!');
                closeModal();
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                alert(`Error logging in: ${errorMessage}`);
            });
    });

    logoutButton.addEventListener('click', () => {
        firebase.auth().signOut().then(() => {
            alert('Successfully logged out!');
        }).catch((error) => {
            alert(`Error logging out: ${error.message}`);
        });
    });

    // Listen for authentication state changes
    firebase.auth().onAuthStateChanged((user) => {
        const navAuthButtons = document.querySelector('.auth-buttons');
        if (user) {
            // User is signed in
            loginButtonNav.style.display = 'none';
            signUpButtonNav.style.display = 'none';
            logoutButton.style.display = 'block';
        } else {
            // User is signed out
            loginButtonNav.style.display = 'block';
            signUpButtonNav.style.display = 'block';
            logoutButton.style.display = 'none';
        }
    });
});