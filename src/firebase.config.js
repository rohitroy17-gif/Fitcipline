// Import the functions you need from the SDKs you need
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDx9C54AppSlfwTXKnOj1s2WY1xlCdSk4Y",
  authDomain: "fitcipline-39bd0.firebaseapp.com",
  projectId: "fitcipline-39bd0",
  storageBucket: "fitcipline-39bd0.firebasestorage.app",
  messagingSenderId: "735637597004",
  appId: "1:735637597004:web:f8573044c86056e2b8bde9",
  measurementId: "G-5CBPYWWPY4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };
export default app;