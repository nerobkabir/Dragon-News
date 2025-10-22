import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import { auth } from '../firebase/firebase.init';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true)

  const findUser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const logout_user = () => {
    return signOut(auth)
  }

  const login_user = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password)
  }

  useEffect(() => {
    const unsubscribed = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser)
        setLoading(false)
    })

    return () => {
        unsubscribed()
    }
  },[])


  const profile = (updateData) => {
    return updateProfile(auth.currentUser, updateData)
  }

  const authData = {
    findUser,
    user,
    setUser,
    logout_user, 
    login_user,
    loading,
    setLoading, 
    profile
  };

  return (
    <AuthContext.Provider value={authData}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
