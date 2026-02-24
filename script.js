// 🔥 Firebase Config - apna config yahan paste karo
const firebaseConfig = {
  apiKey: "AIzaSyBqOuGZ4Gw7zHVBKa89hwtFvvNi_Fx7t7s",
  authDomain: "aesthetic-aura-16873.firebaseapp.com",
  projectId: "aesthetic-aura-16873",
  storageBucket: "aesthetic-aura-16873.firebasestorage.app",
  messagingSenderId: "1047452012823",
  appId: "1:1047452012823:web:8dd9b94cecb32d39f0e752"
};

// Firebase initialize
firebase.initializeApp(firebaseConfig);

// Firestore aur Auth objects
const db = firebase.firestore();
const auth = firebase.auth();

// --------------- INDEX.HTML - Viewer Pins ----------------
const pinsContainer = document.getElementById('pinsContainer');
if(pinsContainer){
    db.collection("pins").orderBy("createdAt","desc").get().then(snapshot=>{
        snapshot.forEach(doc=>{
            const data = doc.data();
            const card = document.createElement("div");
            card.classList.add("pin-card");
            card.innerHTML = `
                <img src="${data.image}" alt="${data.title}">
                <h3>${data.title}</h3>
                <p>${data.description}</p>
            `;
            pinsContainer.appendChild(card);
        });
    });
}

// --------------- ADMIN.HTML - Login ----------------
function login(){
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const errorMsg = document.getElementById("errorMsg");

    if(!emailInput || !passwordInput) return;

    const email = emailInput.value;
    const password = passwordInput.value;

    auth.signInWithEmailAndPassword(email,password)
    .then(()=>{ window.location.href="dashboard.html"; })
    .catch(err=>{
        if(errorMsg) errorMsg.innerText = err.message;
    });
}

// --------------- DASHBOARD.HTML - Admin ----------------
const titleInput = document.getElementById("title");
const imageInput = document.getElementById("image");
const descInput = document.getElementById("description");
const msg = document.getElementById("msg");

// Auth state check - dashboard only
if(titleInput && imageInput){
    auth.onAuthStateChanged(user=>{
        if(!user) window.location.href="admin.html";
    });
}

function logout(){
    auth.signOut().then(()=>{ window.location.href="admin.html"; });
}

function addPin(){
    if(!titleInput || !imageInput) return;

    const title = titleInput.value;
    const image = imageInput.value;
    const description = descInput ? descInput.value : "";

    if(!title || !image){
        alert("Title & Image URL required!");
        return;
    }

    db.collection("pins").add({
        title,
        image,
        description,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    }).then(()=>{
        if(msg) msg.innerText = "Pin Added Successfully!";
        titleInput.value = "";
        imageInput.value = "";
        if(descInput) descInput.value = "";
    });
}