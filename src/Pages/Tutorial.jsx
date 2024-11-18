import React from 'react'
import Nav from '../layouteComponents/Nav'

const Tutorial = () => {
    return (
        <div className='main'>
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
                    </div>
                </div>
            </main>
        </div>
    )
}

export default Tutorial
