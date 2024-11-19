import React, { useContext } from 'react'
import { AuthContext } from '../Provider/AuthProvider'

const Head = () => {
    const { user } = useContext(AuthContext)
    return (
        <div className='flex justify-center items-center py-3 px-2 bg-[#733030] gap-5'>

            {
                user && user?.email ? <h1 className='text-white font-bold'>Welcome! {user.displayName}</h1> :
                    <div className='flex justify-center items-center space-x-4'>
                        <h1 className='text-white font-bold'>Early access to Black Friday deals!</h1>
                        <button className="btn font-bold rounded-full border-2 border-black">Get up to 60% off</button>
                    </div>
            }

{/* {user && user?.email ?
                    <div className='photo'>
                        <img className='w-10 rounded-full' src={user?.photoURL} alt="" />
                    </div>
                    : ""
                } */}

        </div>
    )
}

export default Head
