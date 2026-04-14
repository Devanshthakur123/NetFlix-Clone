// // Import the functions you need
// import { initializeApp } from "firebase/app";
// import {
//   getAuth,
//   createUserWithEmailAndPassword,
//   signInWithEmailAndPassword,
//   signOut,
// } from "firebase/auth";
// import {
//   getFirestore,
//   collection,
//   addDoc
// } from "firebase/firestore";

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyBrtEioc8BqUwsTzTifiOFxa4QyGXT5weQ",
//   authDomain: "netflix-clone-9d0ea.firebaseapp.com",
//   projectId: "netflix-clone-9d0ea",
//   storageBucket: "netflix-clone-9d0ea.appspot.com",
//   messagingSenderId: "313366875249",
//   appId: "1:313366875249:web:28e06302eae716e4a35fd0",
//   measurementId: "G-WQEXSPE79X"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);
// const db = getFirestore(app);

// // ✅ Signup function
// const signup = async (name, email, password) => {
//   try {
//     const res = await createUserWithEmailAndPassword(auth, email, password);
//     const user = res.user;

//     await addDoc(collection(db, "users"), {
//       uid: user.uid,
//       name,
//       authProvider: "local",
//       email,
//     });

//     alert("Signup successful!");
//   } catch (error) {
//     console.error(error);
//     alert(error.message);
//   }
// };

// // ✅ Login function
// const login = async (email, password) => {
//   try {
//     await signInWithEmailAndPassword(auth, email, password);
//     alert("Login successful!");
//   } catch (error) {
//     console.error(error);
//     alert(error.message);
//   }
// };

// // ✅ Logout function
// const logout = () => {
//   signOut(auth);
//   alert("Logged out successfully!");
// };

// // ✅ Export all
// export { auth, db, login, signup, logout };





