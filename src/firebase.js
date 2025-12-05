import { initializeApp } from "firebase/app";
import {
     createUserWithEmailAndPassword, 
     getAuth,
      signInWithEmailAndPassword, 
      signOut} from "firebase/auth";
import {
     addDoc,
      collection,
       getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyD2dWhbZSOYOwT2yrNmgQtOpfnHppl7s48",
  authDomain: "netflix-clone-d917f.firebaseapp.com",
  projectId: "netflix-clone-d917f",
  storageBucket: "netflix-clone-d917f.appspot.com",
  messagingSenderId: "119756347175",
  appId: "1:119756347175:web:3a6c89ba3e2093f0f07b02"
};

const app = initializeApp(firebaseConfig);
const auth=getAuth(app);
const db = getFirestore(app);

const signup = async (name,email,password)=>{
    try{
     const res = await createUserWithEmailAndPassword(auth,email,password);
     const user = res.user;
     await addDoc(collection(db,"user"),{
        uid:user.uid,
        name,
        authProvider:"local",
        email,
     });
    } catch(error){
       console.log(error);
       toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}

const login = async (email,password)=>{
    try{
     await signInWithEmailAndPassword(auth,email,password);
    }catch(error){
       console.log(error);
       toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}

const logout = ()=>{
    signOut(auth);
}

export {auth,db,login,signup,logout};