import { createContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

import {
  doc,
  setDoc,
  getDoc,
} from "firebase/firestore";

import { auth, db } from "../firebase/config";

export const AuthContext = createContext();

function AuthProvider({ children }) {

  const [user, setUser] = useState(null);
  const [rol, setRol] = useState(null);

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {

      setUser(currentUser);

      if (currentUser) {

        try {

          const docRef = doc(db, "usuarios", currentUser.uid);

          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            setRol(docSnap.data().rol);
          } else {
            setRol(null);
          }

        } catch (error) {

          console.log(error);

        }

      } else {

        setRol(null);

      }

    });

    return unsubscribe;

  }, []);

  const register = async (email, password) => {

    const credenciales = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await setDoc(
      doc(db, "usuarios", credenciales.user.uid),
      {
        email: credenciales.user.email,
        rol: "usuario",
      }
    );

    return credenciales;

  };

  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const logout = () => {
    return signOut(auth);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        rol,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;