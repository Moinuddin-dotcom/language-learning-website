import React, { useEffect } from 'react'
import Marquee from 'react-fast-marquee'
import 'animate.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaRegCircleCheck } from 'react-icons/fa6';
import subscripton from "../../sitePicture/subscripton.avif"
import explore from "../../sitePicture/explore.avif"


const LearningWay = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            easing: 'ease-in-out',
            once: true,
        });
    }, []);

    return (
        <div className=''>
            <div className='bg-gradient-to-r from-[#0C5776] from-10% via-[#F8DAD0] via-30% to-[#001C44] to-90% border-t-[#001C44] border-2'>
                <div className='flex justify-center items-center space-x-4 py-5'>
                    <Marquee>
                        <h1 className='text-white font-bold '>Over 15 million subscriptions sold!</h1>
                    </Marquee>
                </div>
            </div>
            <div className='bg-gradient-to-b from-[#2D99AE] to-[#001C44] text-white pb-10'>
                <div className="title">
                    <h1 className='text-4xl font-bold py-10 text-center' data-aos="fade-up" data-aos-once="false">Learn the way you want</h1>
                </div>
                <div className="learn-way-card grid md:grid-cols-2 lg:max-w-[80vw] md:max-w-[90vw] mx-auto ">
                    <div className="card justify-self-center " data-aos="fade-right" data-aos-once="false">
                        <div className="card bg-[#001C44] w-96 md:w-72 lg:w-96  border  flex-grow">
                            <div className="card-body">
                                <button className="card-title btn btn-sm bg-orange-200 hover:bg-orange-200 ">Lingo Bingo App</button>
                                <h1 className="card-title">Award-winning courses to explore at your own pace</h1>
                                <p className='flex items-start gap-2'><FaRegCircleCheck className='text-4xl' /> <span>Access expert-crafted lessons, games, and podcasts that spark real conversations</span></p>
                                <p className='flex items-start gap-2'><FaRegCircleCheck className='text-2xl' /> <span>Create an effective routine that fits your schedule</span></p>
                                <p className='flex items-start gap-2'><FaRegCircleCheck className='text-xl' /> <span>Learn at your own pace and level</span></p>
                            </div>
                            <div className='text-center mb-4'>
                                <button className="btn btn-wide bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white rounded-full">Explore subscriptions</button>
                            </div>
                            <figure>
                                <img
                                    src={subscripton}
                                    alt="subscripton_image" />
                            </figure>
                        </div>
                    </div>
                    <div className="card justify-self-center" data-aos="fade-left" data-aos-once="false">
                        <div className="card bg-[#001C44] w-96 md:w-72 lg:w-96  border">
                            <div className="card-body">
                                <button className="card-title btn btn-sm bg-purple-300 hover:bg-purple-300 ">Lingo Bingo Live</button>
                                <h1 className="card-title">Live online language classes with expert teachers</h1>
                                <p className='flex items-start gap-2'><FaRegCircleCheck className='text-4xl' /> <span>Both 1:1 Private Classes and Group Classes with max. 6 students are available</span></p>
                                <p className='flex items-start gap-2'><FaRegCircleCheck className='text-2xl' /> <span>Choose from hundreds of classes that fit your schedule</span></p>
                                <p className='flex items-start gap-2'><FaRegCircleCheck className='text-xl' /> <span>Take as many classes as you like — it’s unlimited!</span></p>
                            </div>
                            <div className='text-center mb-4'>
                                <button className="btn btn-wide bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white rounded-full">Explore classes</button>
                            </div>
                            <figure>
                                <img
                                    src={explore}
                                    alt="explore_image" />
                            </figure>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LearningWay
