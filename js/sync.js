// Gmail Auth & Cloud Sync (Zero-Friction / Out-of-the-Box)
const Sync = {
    currentUser: null,
    init() {
        const signinBtn = document.getElementById('google-signin-btn');
        const signoutBtn = document.getElementById('google-signout-btn');
        const profileBadge = document.getElementById('user-profile-badge');
        const userAvatar = document.getElementById('user-avatar');
        const userName = document.getElementById('user-name');
        const syncStatus = document.getElementById('dash-sync-status');

        if (typeof firebase !== 'undefined' && firebase.auth) {
            firebase.auth().onAuthStateChanged(user => {
                if (user) {
                    this.currentUser = user;
                    signinBtn.classList.add('hidden');
                    profileBadge.classList.remove('hidden');
                    profileBadge.classList.add('flex');
                    userAvatar.src = user.photoURL || 'https://via.placeholder.com/150';
                    userName.textContent = user.displayName || user.email;
                    if (syncStatus) {
                        syncStatus.textContent = 'Cloud Synced (Gmail)';
                        syncStatus.className = 'text-2xl font-extrabold text-emerald-400 mt-2';
                    }
                    this.pullFromCloud(user.uid);
                } else {
                    this.currentUser = null;
                    signinBtn.classList.remove('hidden');
                    profileBadge.classList.add('hidden');
                    profileBadge.classList.remove('flex');
                    if (syncStatus) {
                        syncStatus.textContent = 'Local Storage (Offline)';
                        syncStatus.className = 'text-2xl font-extrabold text-amber-400 mt-2';
                    }
                }
            });

            signinBtn.addEventListener('click', () => {
                const provider = new firebase.auth.GoogleAuthProvider();
                firebase.auth().signInWithPopup(provider).catch(error => {
                    console.error('Gmail Sign-In Error:', error);
                    alert('Sign in failed: ' + error.message);
                });
            });

            signoutBtn.addEventListener('click', () => {
                firebase.auth().signOut();
            });
        }
    },
    pushToCloud(data) {
        if (!this.currentUser || typeof firebase === 'undefined' || !firebase.firestore) return;
        firebase.firestore().collection('users').doc(this.currentUser.uid).set({
            data: data,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }).catch(err => console.error('Cloud sync push error:', err));
    },
    pullFromCloud(uid) {
        if (typeof firebase === 'undefined' || !firebase.firestore) return;
        firebase.firestore().collection('users').doc(uid).get().then(doc => {
            if (doc.exists && doc.data().data) {
                State.data = doc.data().data;
                State.save();
                // Re-render active tabs if needed
                if (window.UIMess) UIMess.render();
                if (window.UIPersonal) UIPersonal.render();
                if (window.UINotes) UINotes.render();
                if (window.UISettings) UISettings.render();
            }
        }).catch(err => console.error('Cloud sync pull error:', err));
    }
};
