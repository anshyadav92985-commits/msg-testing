// firebase-messaging-sw.js

importScripts('https://www.gstatic.com/firebasejs/12.11.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/12.11.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAFP57-rvdlSMoTqEKtb8iB7WKdeQD0ElM",
  authDomain: "yoooo-a2adb.firebaseapp.com",
  projectId: "yoooo-a2adb",
  storageBucket: "yoooo-a2adb.firebasestorage.app",
  messagingSenderId: "649222863466",
  appId: "1:649222863466:web:b49bbc7bf885ee37b02813"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body
  });
});
