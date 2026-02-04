
import { initializeApp,getApp,getApps } from "firebase/app";
import {getAuth} from 'firebase/auth';
import {getFirestore} from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyAdQJDRKWXl2GM0JsN0Y2MEeDdUbVkaq1U",
    authDomain: "prepwise-359da.firebaseapp.com",
    projectId: "prepwise-359da",
    storageBucket: "prepwise-359da.firebasestorage.app",
    messagingSenderId: "394339731522",
    appId: "1:394339731522:web:a0fd97e124783120f185db",
    measurementId: "G-5M9ECE93CL"
};

// Initialize Firebase
const app =!getApps.length? initializeApp(firebaseConfig):getApp();

export const auth=getAuth(app);
export const db=getFirestore(app);