import React, { useEffect, useState } from 'react'
import { Link, Outlet, useLoaderData, useParams } from 'react-router-dom'
import Nav from '../layouteComponents/Nav'
import ChildOfLessonStyling from './ChildOfLessonStyling'
import Footer from '../layouteComponents/Footer'
import { Helmet } from 'react-helmet-async'

const ChildOfLesson = () => {
    const { Lesson_no } = useParams()
    // console.log(Lesson_no)
    const data = useLoaderData()
    // console.log(data)

    // const [singleCard, setSingleCard] = useState({})
    const [singleCard, setSingleCard] = useState([])
    // const [loading, setloading] = useState(true)
    // console.log(loading)
    // console.log(singleCard)
    useEffect(() => {
        if (Lesson_no) {
            const selectedCard = [...data].filter(lessonCard => lessonCard.Lesson_no == Lesson_no)
            setSingleCard(selectedCard)
            // setloading(selectedCard)
        }
        // if (!Lesson_no) {
        //     // setSingleCard(singleCard)
        //     const selectedCard = [...data].filter(lessonCard => lessonCard.Lesson_no !== Lesson_no)
        //     setSingleCard(selectedCard)
        // }
    }, [data, Lesson_no])
    return (
        <div className='bg-gradient-to-r from-[#0C5776] from-10% via-[#F8DAD0] via-30% to-[#001C44] to-90% '>
            <Helmet>
                <title>Lesson no: {Lesson_no}</title>
            </Helmet>
            <nav>
                <Nav />
            </nav>
            <main className='lg:grid grid-cols-2 gap-10 xl:max-w-[70vw] lg:max-w-[90vw] md:max-w-[70vw] max-w-[80vw] mx-auto my-20 space-y-4'>
                {
                    singleCard.map(cards =>
                        <ChildOfLessonStyling key={cards.id} cards={cards} />
                    )
                }
            </main>

            <Footer />



        </div>
    )
}

export default ChildOfLesson
