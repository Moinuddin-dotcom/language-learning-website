import React from 'react'
import { Link } from 'react-router-dom'

const ParentLessonStyling = ({ learningCard }) => {
    const { Id, Lesson_no, word, pronunciation, meaning, country } = learningCard
    return (
        <div>
            <Link to={`/details/${Lesson_no}`} className="card bg-[#ffd6c4] shadow-xl">
                <div className="card-body text-center">
                    <p>Lesson_no: {Lesson_no}</p>
                </div>
            </Link>
        </div>
    )
}

export default ParentLessonStyling
