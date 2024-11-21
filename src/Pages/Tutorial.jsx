import React from 'react'
import Nav from '../layouteComponents/Nav'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Footer from '../layouteComponents/Footer'

const Tutorial = () => {
    return (
        <div className='main bg-gradient-to-b from-[#2D99AE] to-[#001C44] text-white'>
            <Helmet>
                <title>Lingo Bingo | Tutorial</title>
            </Helmet>
            <nav>
                <Nav />
            </nav>
            <main className='my-20'>
                <h1 className='text-black font-semibold text-center text-xl bg-[#F8DAD0] py-2 my-2 cursor-pointer'>Tutorials</h1>
                <div className='max-w-[80vw] mx-auto mt-20 grid md:grid-cols-2  gap-10'>
                    <div className='space-y-4'>
                        <iframe
                            width="100%"
                            height="315"
                            src="https://www.youtube.com/embed/gR0SYOCZaNY"
                            title="YouTube video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className='rounded-2xl'>
                        </iframe>
                        <Link to={"/learning"} className="btn bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white btn-wide">Learn Vocabularies</Link>
                    </div>
                    <div className='space-y-4'>
                        <iframe
                            width="100%"
                            height="315"
                            src="https://www.youtube.com/embed/MiXoD55cKKM"
                            title="YouTube video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className='rounded-2xl'>
                        </iframe>
                        <Link to={"/learning"} className="btn bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white btn-wide">Learn Vocabularies</Link>
                    </div>
                    <div className='space-y-4'>
                        <iframe
                            width="100%"
                            height="315"
                            src="https://www.youtube.com/embed/Y025zcNWbmg"
                            title="YouTube video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className='rounded-2xl'>
                        </iframe>
                        <Link to={"/learning"} className="btn bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white btn-wide">Learn Vocabularies</Link>
                    </div>
                    <div className='space-y-4'>
                        <iframe
                            width="100%"
                            height="315"
                            src="https://www.youtube.com/embed/ieyLUxtwch4"
                            title="YouTube video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className='rounded-2xl'>
                        </iframe>
                        <Link to={"/learning"} className="btn bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white btn-wide">Learn Vocabularies</Link>
                    </div>
                    <div className='space-y-4'>
                        <iframe
                            width="100%"
                            height="315"
                            src="https://www.youtube.com/embed/wtiFx1TRCq0"
                            title="YouTube video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className='rounded-2xl'>
                        </iframe>
                        <Link to={"/learning"} className="btn bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white btn-wide">Learn Vocabularies</Link>
                    </div>
                    <div className='space-y-4'>
                        <iframe
                            width="100%"
                            height="315"
                            src="https://www.youtube.com/embed/CEx2fPn-_UE"
                            title="YouTube video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className='rounded-2xl'>
                        </iframe>
                        <Link to={"/learning"} className="btn bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white btn-wide">Learn Vocabularies</Link>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default Tutorial
