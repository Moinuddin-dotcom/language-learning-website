import React from 'react'

const Head = () => {
    return (
        <div className='flex justify-center items-center py-3 px-2 bg-[#733030] gap-5'>
            <h1 className='text-white font-bold'>Early access to Black Friday deals!</h1>
            {/* <h1 className='text-white font-bold text-2xl'>Welcome</h1> */}
            <button className="btn font-bold rounded-full border-2 border-black">Get up to 60% off</button>
        </div>
    )
}

export default Head
