
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBwlUR2Fnmf26V-QGKzqXlIPMA2epVOHAs",
  authDomain: "goalproject-mj.firebaseapp.com",
  projectId: "goalproject-mj",
  storageBucket: "goalproject-mj.firebasestorage.app",
  messagingSenderId: "473152597138",
  appId: "1:473152597138:web:82d9eb85d9170bb42dca4b"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)