import { initializeApp, getApps, getApp } from
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCsooecLJqIUZoqQ5e9zNotNp1C81FQ79A",
  authDomain: "fran-7fccc.firebaseapp.com",
  projectId: "fran-7fccc",
  storageBucket: "fran-7fccc.firebasestorage.app",
  messagingSenderId: "450378193322",
  appId: "1:450378193322:web:057a474951239b624b33d3"
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
