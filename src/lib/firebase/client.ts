"use client";

import { getApp, getApps, initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA6tJWUuTXGuf-PruVI-0BfettDoJ81mh0",
  authDomain: "assistante-dentair.firebaseapp.com",
  projectId: "assistante-dentair",
  storageBucket: "assistante-dentair.firebasestorage.app",
  messagingSenderId: "55822403029",
  appId: "1:55822403029:web:8675b15176adc03726a95c",
};

function getFirebaseApp() {
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

export function getFirebaseDb() {
  return getFirestore(getFirebaseApp());
}
