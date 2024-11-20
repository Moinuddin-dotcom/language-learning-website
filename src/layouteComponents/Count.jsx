import CountUp, { useCountUp } from 'react-countup';
import { FaUserGraduate } from 'react-icons/fa';
import { IoBookOutline } from 'react-icons/io5';
import { MdOutlineNoteAlt } from 'react-icons/md';
import { RiEye2Line } from 'react-icons/ri';
import LearningWay from './LearningWay';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import PeopleLove from './PeopleLove';

const Count = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            easing: 'ease-in-out',
            once: true,
        });
    }, []);

    return (
        <div>
            <div className='text-center space-y-5 border-t-[#001C44] border-2 py-28 px-5 bg-gradient-to-b from-[#2D99AE] to-[#001C44] text-white ' >
            {/* bg-[#2D99AE] */}
                <h1 className='font-bold text-6xl' data-aos="fade-up" data-aos-once="false">The Proven Lingo Dingo</h1>
                <p className=' text-md text-white' data-aos="fade-up" data-aos-once="false">Have real conversations faster. Whether you’re learning with the award-winning <br /> app or accessing live online classes taught by world-class teachers, <br /> the Babbel Method is designed to get you speaking within just three weeks</p>
                <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-between items-center space-y-5' data-aos="fade-up" data-aos-once="false">
                    <div className="user border p-10 flex flex-col justify-center items-center font-bold rounded-xl space-y-2 w-[250px]">
                        <div className="logo text-4xl">
                            <FaUserGraduate className='text-green-600' />
                        </div>
                        <div className='text-4xl' data-aos-once="false">
                            <CountUp

                                start={0} end={100} delay={0}>
                                {({ countUpRef }) => (
                                    <div>
                                        <span ref={countUpRef} />K
                                    </div>
                                )}
                            </CountUp>
                        </div>
                        <div className="user text-2xl">Our users</div>
                    </div>
                    <div className="user border p-10 flex flex-col justify-center items-center font-bold rounded-xl space-y-2 w-[250px]">
                        <div className="lesson text-4xl">
                            <MdOutlineNoteAlt className='text-green-600' />
                        </div>
                        <div className='text-4xl'>
                            <CountUp start={0} end={10} delay={1}>
                                {({ countUpRef }) => (
                                    <div>
                                        <span ref={countUpRef} />
                                    </div>
                                )}
                            </CountUp>
                        </div>
                        <div className="user text-2xl">Lesson</div>
                    </div>
                    <div className="user border p-10 flex flex-col justify-center items-center font-bold rounded-xl space-y-2 w-[250px]">
                        <div className="vocabulary text-4xl">
                            <IoBookOutline className='text-green-600' />
                        </div>
                        <div className='text-4xl'>
                            <CountUp start={0} end={10} delay={2}>
                                {({ countUpRef }) => (
                                    <div>
                                        <span ref={countUpRef} />
                                    </div>
                                )}
                            </CountUp>
                        </div>
                        <div className="user text-2xl">Vocabulary</div>
                    </div>
                    <div className="user border p-10 flex flex-col justify-center items-center font-bold rounded-xl space-y-2 w-[250px]">
                        <div className="Tutorial text-4xl">

                            <RiEye2Line className='text-green-600' />
                        </div>
                        <div className='text-4xl'>
                            <CountUp start={0} end={50} delay={3}>
                                {({ countUpRef }) => (
                                    <div>
                                        <span ref={countUpRef} />
                                    </div>
                                )}
                            </CountUp>
                        </div>
                        <div className="user text-2xl">Tutorial</div>
                    </div>

                </div>
            </div>
            <LearningWay />
            <PeopleLove />
        </div>
    )
}

export default Count
