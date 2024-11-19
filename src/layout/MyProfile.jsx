import React, { useContext } from 'react'
import Nav from '../layouteComponents/Nav'
import { AuthContext } from '../Provider/AuthProvider'

const MyProfile = () => {
    const { user } = useContext(AuthContext)
    return (
        <div>
            <nav>
                <Nav />
            </nav>
            Log in users Data
        </div>
    )
}

export default MyProfile
