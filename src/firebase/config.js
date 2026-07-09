import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD1omESK7kM9LkFSUDcHFUan4UxeLZr99o",
  authDomain: "entrega-final-react-dd91f.firebaseapp.com",
  projectId: "entrega-final-react-dd91f",
  storageBucket: "entrega-final-react-dd91f.firebasestorage.app",
  messagingSenderId: "672234578827",
  appId: "1:672234578827:web:fdd38644477de12777458e",
  
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);