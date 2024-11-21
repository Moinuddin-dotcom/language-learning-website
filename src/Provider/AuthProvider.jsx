import { useEffect, useState } from "react"
import { createContext } from "react"
import app from "../Firebase/Firebase.config"
import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";

export const AuthContext = createContext()
const auth = getAuth(app)

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const provider = new GoogleAuthProvider()
    // console.log(user, loading)

    const creatUser = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const userlogIn = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)

    }

    const handleGoolgeLogIn = () => {
        setLoading(true)
        return signInWithPopup(auth, provider)

    }



    const updateUserProfile = (userData) => {
        return updateProfile(auth.currentUser, userData)
    }


    const logOut = () => {
        setLoading(true)
        return signOut(auth)
            .then(() => {
                // console.log("User signed out")
                // setUser(null)
            })
            .catch(err => {
                console.log("Error signing out: ", err.message)
            })

    }



    useEffect(() => {
        const unsubscribe = onAuthStateChanged((auth), currentUser => {
            setUser(currentUser)
            setLoading(false)
            // console.log(currentUser)
        })
        return () => {
            unsubscribe()
        }

    }, [])


    const authInfo = {
        user,
        setUser,
        creatUser,
        logOut,
        userlogIn,
        loading,
        updateUserProfile,
        handleGoolgeLogIn
    }
    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider
