import { useEffect, useState } from "react"
import { createContext } from "react"
import app from "../Firebase/Firebase.config"
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";

export const AuthContext = createContext()
const auth = getAuth(app)

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    console.log(user)

    const creatUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const userlogIn = (email, password) => {
        // setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)

    }

    const logOut = () => {
        // setLoading(true)
        return signOut(auth)
            .then(() => {
                console.log("User signed out")
                // setUser(null)
            })
            .catch(err => {
                console.log("Error signing out: ", err.message)
            })

    }



    useEffect(() => {
        const unsubscribe = onAuthStateChanged((auth), currentUser => {
            setUser(currentUser)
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
        userlogIn
    }
    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider
