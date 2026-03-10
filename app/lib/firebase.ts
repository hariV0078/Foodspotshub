// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBNevTKKzpEUK_X3z4w89lt0eR3wB5wWKo",
  authDomain: "foodspotshub.firebaseapp.com",
  projectId: "foodspotshub",
  storageBucket: "foodspotshub.firebasestorage.app",
  messagingSenderId: "543270586033",
  appId: "1:543270586033:web:0c3b1e95e09a73f3854490",
  measurementId: "G-D7XXS920Y5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Export the services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;