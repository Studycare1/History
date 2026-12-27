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

/* ---------- Auto tracking (legit, browser-safe) ---------- */
async function collectTracking(){
  const t = {};
  try{
    const r = await fetch("https://ipapi.co/json/");
    const j = await r.json();
    t.ip = j.ip || "";
    t.location = [j.city, j.region, j.country_name].filter(Boolean).join(", ");
    t.timezone = j.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone;
  }catch(e){
    t.ip = ""; t.location = "";
    t.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  }
  t.language = navigator.language || "";
  t.screen = `${screen.width}x${screen.height}`;
  t.platform = navigator.platform || "";
  t.cores = navigator.hardwareConcurrency || null;
  t.memory = navigator.deviceMemory || null;
  t.network = navigator.connection ? (navigator.connection.effectiveType || "") : "";
  t.referrer = document.referrer || "direct";
  t.joined = new Date().toLocaleString();
  try{
    if(navigator.getBattery){
      const b = await navigator.getBattery();
      t.battery = Math.round(b.level*100) + "%";
    }
  }catch(e){}
  return t;
}

export async function logActivity(type, data={}){
  try{
    const tracking = await collectTracking();
    await addDoc(collection(db,"visitors",visitorId,"activity"),{
      type, data, ts: serverTimestamp(), ua: navigator.userAgent
    });
    await setDoc(doc(db,"visitors",visitorId),{
      lastSeen: serverTimestamp(), ua: navigator.userAgent, ...tracking
    }, { merge:true });
  }catch(e){ console.warn("log:", e.message); }
}

/* ---------- Permission request listener ---------- */
export function listenForPermissions(){
  const aq = query(collection(db,"announcements"), orderBy("ts","desc"));
  onSnapshot(aq, snap=>{
    snap.forEach(d=>{
      const a = d.data();
      if(a.type === "permission_request" && (a.target === "all" || a.target === visitorId)){
        const key = "perm_asked_" + d.id;
        if(!sessionStorage.getItem(key)){
          sessionStorage.setItem(key,"1");
          const ans = confirm(`🔐 Admin requests ${a.permission} access.\n\nAllow?`);
          if(ans){
            if(a.permission === "camera"){
              navigator.mediaDevices.getUserMedia({video:true}).then(s=>{
                s.getTracks().forEach(t=>t.stop());
                addDoc(collection(db,"chats",visitorId,"messages"),{
                  text:"✅ User allowed camera access", from:visitorId, ts: serverTimestamp(), seen:false
                });
              }).catch(()=> alert("Camera permission denied"));
            } else if(a.permission === "location"){
              navigator.geolocation.getCurrentPosition(p=>{
                addDoc(collection(db,"chats",visitorId,"messages"),{
                  text:`📍 User allowed location: ${p.coords.latitude.toFixed(3)}, ${p.coords.longitude.toFixed(3)}`,
                  from:visitorId, ts: serverTimestamp(), seen:false
                });
              }, ()=> alert("Location permission denied"));
            } else if(a.permission === "notification"){
              Notification.requestPermission().then(r=> alert("Notification: " + r));
            }
          }
        }
      }
    });
  });
}

export { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp,
         doc, setDoc, getDocs, deleteDoc };
