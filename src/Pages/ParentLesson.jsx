import React from 'react'
import Nav from '../layouteComponents/Nav'
import { Link, useLoaderData } from 'react-router-dom'
import StartLearningCard from './ParentLessonStyling'
import ParentLessonStyling from './ParentLessonStyling'
import Footer from '../layouteComponents/Footer'
import { Helmet } from 'react-helmet-async'

const ParentLesson = () => {
    const allData = useLoaderData()
    // console.log(allData)
    return (
        <div className='bg-gradient-to-b from-[#2D99AE] to-[#001C44]'>
            <Helmet>
                <title>Start-learning</title>
            </Helmet>
            <nav>
                <Nav />
            </nav>
            <main>
                {/* <h1>Start Learning</h1>
                <p>Welcome to our learning platform. Here, you will find various resources to help you improve your linguistic skills.</p> */}
                <div className="learningAndTutorial lg:grid grid-cols-12 space-y-10 gap-5 max-w-[90vw] mx-auto p-5
                ">

                    <div className="start-learning  col-span-6  px-5 ">
                    <h1 className='text-black font-semibold text-center text-xl bg-[#F8DAD0] py-2 rounded-xl cursor-pointer'>Read our Lessons</h1>
                        <div className='grid md:grid-cols-2 lg:grid-cols-1 xl:lg:grid-cols-2 gap-10 my-10'>
                           
                            {
                                allData.map(lesson =>
                                    <Link to={`/learning/${lesson.Lesson_no}`} className="btn btn-wide bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white" key={lesson.id}>
                                        Lesson:{lesson.Lesson_no}</Link >
                                )
                            }
                        </div>
                        {/* {
                            allData.map((learningCard) =>
                                <ParentLessonStyling key={learningCard.Id} learningCard={learningCard} />)
                        } */}
                        {/* <button onClick={allCardDisplay} className="btn">Show all</button> */}
                    </div>


                    {/* tutorial section */}
                    <div className="tutorial space-y-5 col-span-6">
                        <button className="btn bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white w-full">Tutorials:</button>
                        {/* <video src="https://www.youtube.com/watch?v=fOwU3Iav72c"></video> */}
                        <iframe
                            width="100%"
                            height="315"
                            src="https://www.youtube.com/embed/gR0SYOCZaNY"
                            title="YouTube video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className='rounded-2xl'
                        ></iframe>
                        <iframe
                            width="100%"
                            height="315"
                            src="https://www.youtube.com/embed/MiXoD55cKKM"
                            title="YouTube video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className='rounded-2xl'
                        ></iframe>
                        <Link to={"/tutorial"} className='btn btn-warning w-full'>View more</Link>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default ParentLesson
