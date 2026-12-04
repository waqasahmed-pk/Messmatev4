// Firebase Configuration & Initialization
const firebaseConfig = {
    apiKey: "AIzaSyDefaultPlaceholderKeyForQuickSetup",
    authDomain: "messmate-app.firebaseapp.com",
    projectId: "messmate-app",
    storageBucket: "messmate-app.appspot.com",
    messagingSenderId: "1234567890",
    appId: "1:1234567890:web:abcdef"
};

// Initialize Firebase if SDKs are loaded
if (typeof firebase !== 'undefined') {
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
}
