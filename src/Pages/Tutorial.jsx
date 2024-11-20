import React from 'react'
import Nav from '../layouteComponents/Nav'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

const Tutorial = () => {
    return (
        <div className='main'>
            <Helmet>
                <title>Lingo Bingo | Tutorial</title>
            </Helmet>
            <nav>
                <Nav />
            </nav>
            <main>
                <div className='max-w-[80vw] mx-auto mt-20 grid grid-cols-2  gap-10'>
                    <div>
                        <iframe
                            width="100%"
                            height="315"
                            src="https://www.youtube.com/embed/gR0SYOCZaNY"
                            title="YouTube video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className='rounded-2xl'>
                        </iframe>
                        <Link to={"/learning"} className="btn">Learn Vocabularies</Link>
                    </div>
                    <div>
                        <iframe
                            width="100%"
                            height="315"
                            src="https://www.youtube.com/embed/MiXoD55cKKM"
                            title="YouTube video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className='rounded-2xl'>
                        </iframe>
                        <Link to={"/learning"} className="btn">Learn Vocabularies</Link>
                    </div>
                    <div>
                        <iframe
                            width="100%"
                            height="315"
                            src="https://www.youtube.com/embed/Y025zcNWbmg"
                            title="YouTube video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className='rounded-2xl'>
                        </iframe>
                        <Link to={"/learning"} className="btn">Learn Vocabularies</Link>
                    </div>
                    <div>
                        <iframe
                            width="100%"
                            height="315"
                            src="https://www.youtube.com/embed/ieyLUxtwch4"
                            title="YouTube video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className='rounded-2xl'>
                        </iframe>
                        <Link to={"/learning"} className="btn">Learn Vocabularies</Link>
                    </div>
                    <div>
                        <iframe
                            width="100%"
                            height="315"
                            src="https://www.youtube.com/embed/wtiFx1TRCq0"
                            title="YouTube video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className='rounded-2xl'>
                        </iframe>
                        <Link to={"/learning"} className="btn">Learn Vocabularies</Link>
                    </div>
                    <div>
                        <iframe
                            width="100%"
                            height="315"
                            src="https://www.youtube.com/embed/CEx2fPn-_UE"
                            title="YouTube video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className='rounded-2xl'>
                        </iframe>
                        <Link to={"/learning"} className="btn">Learn Vocabularies</Link>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default Tutorial
