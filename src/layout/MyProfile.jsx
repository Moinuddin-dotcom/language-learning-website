import React, { useContext } from 'react'
import Nav from '../layouteComponents/Nav'
import { AuthContext } from '../Provider/AuthProvider'
import { Helmet } from 'react-helmet-async'

const MyProfile = () => {
    const { user } = useContext(AuthContext)
    return (
        <div>
            <Helmet>
                <title>Lingo Bingo | MyProfile</title>
            </Helmet>
            <nav>
                <Nav />
            </nav>
            <main className='max-w-[50vw] mx-auto my-20 h-40'>
                {user && user?.email && <h1 className='text-black font-bold'>Welcome! {user.displayName}</h1>}
                {
                    user && user?.email &&
                    <div className="card card-side bg-green-600 p-5 ">
                        <figure>
                            <img
                                className='rounded-xl w-[300px]'
                                src={user.photoURL}
                                alt="user_image" />
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title">Name: {user.displayName}</h2>
                            <p>{user.email}</p>
                            <button className="btn">Update your profile</button>
                        </div>
                    </div>
                }
            </main>
        </div>
    )
}

export default MyProfile
