import React, { useContext } from 'react'
import Nav from '../layouteComponents/Nav'
import { AuthContext } from '../Provider/AuthProvider'
import { Helmet } from 'react-helmet-async'
import 'animate.css';

const MyProfile = () => {
    const { user } = useContext(AuthContext)
    return (
        <div className='bg-gradient-to-r from-[#0C5776] from-10% via-[#F8DAD0] via-30% to-[#001C44] to-90% min-h-screen'>
            <Helmet>
                <title>Lingo Bingo | MyProfile</title>
            </Helmet>
            <nav>
                <Nav />
            </nav>
            <main className='max-w-[50vw] mx-auto my-20 h-40'>
                {user && user?.email && <h1 className='font-bold text-center my-20 text-6xl bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white p-2 rounded-full animate__animated animate__tada'>Welcome! {user.displayName}</h1>}
                {
                    user && user?.email &&
                    <div className="card card-side border border-white text-white p-5 ">
                        <figure>
                            <img
                                className='rounded-xl w-[300px]'
                                src={user.photoURL}
                                alt="user_image" />
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title">Name: {user.displayName}</h2>
                            <p>{user.email}</p>
                            <button className="btn bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white">Update your profile</button>
                        </div>
                    </div>
                }
            </main>
        </div>
    )
}

export default MyProfile
