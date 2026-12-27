import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy,
         serverTimestamp, doc, setDoc, getDocs, deleteDoc }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth, signInAnonymously }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDh6oMbHVIYGddynfLznxkjT7ibklXW7KU",
  authDomain: "history-f3ff6.firebaseapp.com",
  projectId: "history-f3ff6",
  storageBucket: "history-f3ff6.firebasestorage.app",
  messagingSenderId: "334562349446",
  appId: "1:334562349446:web:529a0280459c1dd8aa5c07"
};

export const app  = initializeApp(firebaseConfig);
export const db   = getFirestore(app);
export const auth = getAuth(app);

try { await signInAnonymously(auth); } catch(e){ console.warn("Auth:", e.message); }

export let visitorId = localStorage.getItem("sc_vid");
if(!visitorId){
  visitorId = "v_" + Math.random().toString(36).slice(2,10);
  localStorage.setItem("sc_vid", visitorId);
}

export async function logActivity(type, data={}){
  try{
    await addDoc(collection(db,"visitors",visitorId,"activity"),{
      type, data, ts: serverTimestamp(), ua: navigator.userAgent
    });
    await setDoc(doc(db,"visitors",visitorId),{
      lastSeen: serverTimestamp(), ua: navigator.userAgent
    }, { merge:true });
  }catch(e){ console.warn("log:", e.message); }
}

export { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp,
         doc, setDoc, getDocs, deleteDoc };
