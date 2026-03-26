// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDFUZRrTIvUiT4f3lB8qZOJnIaI84NDwOI",
  authDomain: "sri-anjaneya-foods.firebaseapp.com",
  projectId: "sri-anjaneya-foods",
  storageBucket: "sri-anjaneya-foods.firebasestorage.app",
  messagingSenderId: "730927558297",
  appId: "1:730927558297:web:70585d058b342bdb8fd208",
  measurementId: "G-DBNNHYQ0WS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
// const analytics = getAnalytics(app);