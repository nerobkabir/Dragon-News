// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBS1Y4bbKgo8Z9NghjyKc-ou8Ygz4-SBq8",
  authDomain: "dragon-news-448d7.firebaseapp.com",
  projectId: "dragon-news-448d7",
  storageBucket: "dragon-news-448d7.firebasestorage.app",
  messagingSenderId: "379695949105",
  appId: "1:379695949105:web:b8e0609822dc662018fc10"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);