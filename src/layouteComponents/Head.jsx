import React, { useContext } from 'react'
import { AuthContext } from '../Provider/AuthProvider'
import Marquee from "react-fast-marquee";
import 'animate.css';

const Head = () => {
    const { user } = useContext(AuthContext)
    return (
        <div className='flex justify-center items-center py-3 px-2 bg-[#733030] gap-5'>

            {
                user && user?.email ?
                    // <Marquee>
                    <h1 className='text-white font-bold animate__animated animate__bounce'>Welcome! {user.displayName}</h1>
                    //   {/* </Marquee>  */}
                    :
                    <div className='flex justify-center items-center space-x-4'>
                        <Marquee> <h1 className='text-white font-bold '>Early access to Black Friday deals!</h1></Marquee>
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
