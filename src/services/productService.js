import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";

import { db } from "../firebase/config";

const productsRef = collection(db, "productos");

export const getProducts = async () => {
  const snapshot = await getDocs(productsRef);

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

export const createProduct = async (product) => {
  return await addDoc(productsRef, product);
};

export const editProduct = async (id, product) => {
  const productRef = doc(db, "productos", id);

  await updateDoc(productRef, product);
};

export const removeProduct = async (id) => {
  const productRef = doc(db, "productos", id);

  await deleteDoc(productRef);
};