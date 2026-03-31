
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
   authDomain: "interviewsystem-43ade.firebaseapp.com",
  projectId: "interviewsystem-43ade",
  storageBucket: "interviewsystem-43ade.firebasestorage.app",
  messagingSenderId: "77160547564",
  appId: "1:77160547564:web:9952cdae91039bc59751c9"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}