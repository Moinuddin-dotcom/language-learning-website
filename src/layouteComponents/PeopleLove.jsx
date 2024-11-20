import React from 'react'

const PeopleLove = () => {
    return (
        <div className='bg-orange-400 '>
            <div className="carousel w-full my-36">
                <div id="slide1" className="carousel-item w-full flex flex-col ">
                    <div className='max-w-[80vw] md:max-w-[70vw] lg:max-w-[50vw] xl:max-w-[40vw] mx-auto'>
                        <div className="flex flex-col space-y-4">
                            <h1 className='text-4xl font-bold'> People love Babbel</h1>
                            <p className='text-lg text-gray-600 font-bold'>MIllions of 5-star reviews.**</p>
                            <div className='space-x-2'>
                                <a href="#slide4" className="btn btn-circle">❮</a>
                                <a href="#slide2" className="btn btn-circle">❯</a>
                            </div>
                        </div>
                        <div className='mt-20'>
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
                                <div className='space-y-3'>
                                    <h1 className='text-xl font-bold'> Andrew | Excellent</h1>
                                    <p className='text-lg font-semibold'> Almost like real immersion. Practical dialogues that will be useful when I’ll have conversations in Italian.</p>
                                </div>
                                <div className='space-y-3'>
                                    <h1 className='text-xl font-bold'> Pat | Excellent</h1>
                                    <p className='text-lg font-semibold'> Great way to learn a language. Fun, interactive, and engaging. I am enjoying the course immensely and would recommend it to anyone who wishes to learn a second language</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="slide2" className="carousel-item w-full flex flex-col ">
                    <div className='max-w-[80vw] md:max-w-[70vw] lg:max-w-[50vw] xl:max-w-[40vw] mx-auto'>

                        <div className="flex flex-col space-y-4">
                            <h1 className='text-4xl font-bold'> People love Babbel</h1>
                            <p className='text-lg text-gray-600 font-bold'>MIllions of 5-star reviews.**</p>
                            <div className='space-x-2'>
                                <a href="#slide1" className="btn btn-circle">❮</a>
                                <a href="#slide3" className="btn btn-circle">❯</a>
                            </div>
                        </div>
                        <div className='mt-20'>
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
                                <div className='space-y-3'>
                                    <h1 className='text-xl font-bold'> Andrew | Excellent</h1>
                                    <p className='text-lg font-semibold'> Almost like real immersion. Practical dialogues that will be useful when I’ll have conversations in Italian.</p>
                                </div>
                                <div className='space-y-3'>
                                    <h1 className='text-xl font-bold'> Pat | Excellent</h1>
                                    <p className='text-lg font-semibold'> Great way to learn a language. Fun, interactive, and engaging. I am enjoying the course immensely and would recommend it to anyone who wishes to learn a second language</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="slide3" className="carousel-item w-full flex flex-col ">
                    <div className='max-w-[80vw] md:max-w-[70vw] lg:max-w-[50vw] xl:max-w-[40vw] mx-auto'>

                        <div className="flex flex-col space-y-4">
                            <h1 className='text-4xl font-bold'> People love Babbel</h1>
                            <p className='text-lg text-gray-600 font-bold'>MIllions of 5-star reviews.**</p>
                            <div className='space-x-2'>
                                <a href="#slide2" className="btn btn-circle">❮</a>
                                <a href="#slide4" className="btn btn-circle">❯</a>
                            </div>
                        </div>
                        <div className='mt-20'>
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
                                <div className='space-y-3'>
                                    <h1 className='text-xl font-bold'> Andrew | Excellent</h1>
                                    <p className='text-lg font-semibold'> Almost like real immersion. Practical dialogues that will be useful when I’ll have conversations in Italian.</p>
                                </div>
                                <div className='space-y-3'>
                                    <h1 className='text-xl font-bold'> Pat | Excellent</h1>
                                    <p className='text-lg font-semibold'> Great way to learn a language. Fun, interactive, and engaging. I am enjoying the course immensely and would recommend it to anyone who wishes to learn a second language</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="slide4" className="carousel-item w-full flex flex-col ">
                    <div className='max-w-[80vw] md:max-w-[70vw] lg:max-w-[50vw] xl:max-w-[40vw] mx-auto'>

                        <div className="flex flex-col space-y-4">
                            <h1 className='text-4xl font-bold'> People love Babbel</h1>
                            <p className='text-lg text-gray-600 font-bold'>MIllions of 5-star reviews.**</p>
                            <div className='space-x-2'>
                                <a href="#slide3" className="btn btn-circle">❮</a>
                                <a href="#slide1" className="btn btn-circle">❯</a>
                            </div>
                        </div>
                        <div className='mt-20'>
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
                                <div className='space-y-3'>
                                    <h1 className='text-xl font-bold'> Andrew | Excellent</h1>
                                    <p className='text-lg font-semibold'> Almost like real immersion. Practical dialogues that will be useful when I’ll have conversations in Italian.</p>
                                </div>
                                <div className='space-y-3'>
                                    <h1 className='text-xl font-bold'> Pat | Excellent</h1>
                                    <p className='text-lg font-semibold'> Great way to learn a language. Fun, interactive, and engaging. I am enjoying the course immensely and would recommend it to anyone who wishes to learn a second language</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PeopleLove
