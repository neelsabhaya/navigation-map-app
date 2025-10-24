// src/lib/firebase.js
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import * as geofirestore from 'geofirestore';

const firebaseConfig = {
  apiKey: "AIzaSyDV6Z8qu9IAMYZMhg05ER0-8xVKJ1QZhXU",
  authDomain: "navigation-map-app-b1f59.firebaseapp.com",
  projectId: "navigation-map-app-b1f59",
  storageBucket: "navigation-map-app-b1f59.firebasestorage.app",
  messagingSenderId: "807349439323",
  appId: "1:807349439323:web:94e490c271880a5a77287e",
};

// Initialize Firebase (avoid duplicate initialization)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps();

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);

// Initialize GeoFirestore
export const GeoFirestore = geofirestore.initializeApp(db);

export default app;
