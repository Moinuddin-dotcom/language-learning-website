import React from 'react'
import { Link } from 'react-router-dom'
import Nav from '../layouteComponents/Nav'

const ParentLessonStyling = ({ learningCard }) => {
    const { Id, Lesson_no, word, pronunciation, meaning, country } = learningCard
    return (
        <div>
            <nav>
                {/* <Nav /> */}
            </nav>

            <Link to={`/details/${Lesson_no}`} className="card bg-[#ffd6c4] shadow-xl">
                <div className="card-body text-center">
                    {/* <h2 className='font-bold text-2xl underline'>{word}</h2>
                <p>Pronunciation: <span className='underline'>{pronunciation}</span> </p>
                <p><span className='underline'>Meaning:</span> <span className='font-bold text-green-600' >{meaning}</span></p>
                <p className='font-bold'>{country}</p> */}
                    <p>Lesson_no: {Lesson_no}</p>
                </div>
            </Link>
        </div>
    )
}

export default ParentLessonStyling
