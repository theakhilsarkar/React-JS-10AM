import { initializeApp } from "firebase/app";
import {
  getFirestore,
  getDocs,
  collection,
  addDoc,
  doc,
  setDoc,
} from "firebase/firestore";
import { signInWithEmailAndPassword, getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyATxXsAn6QpW7TRc9LL0yk_KhUS1AjugIs",
  authDomain: "react-book-10am.firebaseapp.com",
  projectId: "react-book-10am",
  storageBucket: "react-book-10am.firebasestorage.app",
  messagingSenderId: "219388670787",
  appId: "1:219388670787:web:321abce715de71512b35f6",
  measurementId: "G-X5PMS01TM1",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

export const store = getFirestore(app);
export const auth = getAuth(app);

// ! sign in + add user in store
export const signInWithEmailPassword = (email, password, navigate) => {
  signInWithEmailAndPassword(auth, email, password).then(() => {
    addDoc(collection(store, "users"), {
      email: email,
      password: password,
    }).then(() => {
      navigate("/users", { replace: true });
    });
  });
};

// ! get users from store

// Presentation Date - 08/09/2025, Monday

// 1. project description all features
// 2. presentation - role wise work,
// 3. live demonstration of website

// database

// relational - table, tabular form - row,col
// non-relational - document & collection

// collection(folder) - it can hold multiple docs.
// document - data(key-value),collection

// collection --> docs(unique id, doc id)

export const updateUser = async () => {
  const userRef = collection(store, "users");
  await setDoc(doc(userRef, "user-test-2"), {
    email: "user-test-new@gmail.com",
    password: "123456",
  });
};

// doc id - unique id
// setDoc - you can define doc id by your self.
// set doc ==> doc id same - update, polymorphism
// set doc ==> doc id defferent - add

// chat app
// page - 1
// sign in
//     --> Sign in with email and password
//     --> Sign in google
//          BEnD--> user info add in firestore
// --> after sign in --> users list
// sign up
//     --> sign up with email and password

// user-list
//  --> display username/phone/email/
//  --> display profile photo - dummy
// --> on click of a user --> chat page

// chat-page
// current user + on click user = display

// firestore structure

// collection(to hold multiple docs) -> doc(to hold info,key value) -> collection -> doc

// chatroom(main collection of chat)
//                                   --> doc()
//                                        --> chats(all chat of two user)

// chatroom
// doc(raj_jay)
// chats
// (msg,sender:(current user),receiver:(on click user),time,isSeen:false,isEdited:false)
//  1:hii
//  2:hello
//  3: good morning


// raj -> jay
// jay -> raj


// hii ---> &*&t13281tgjahbs871