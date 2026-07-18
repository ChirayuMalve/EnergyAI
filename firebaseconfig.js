import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAE056Qtf_H8DWl7U5d7by_xIfG75zQXpI",
  authDomain: "energyai-b8ac1.firebaseapp.com",
  databaseURL: "https://energyai-b8ac1-default-rtdb.firebaseio.com/",
  projectId: "energyai-b8ac1",
  storageBucket: "energyai-b8ac1.firebasestorage.app",
  messagingSenderId: "612704818966",
  appId: "1:612704818966:web:4edc19fae3e6334989a237",
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db };