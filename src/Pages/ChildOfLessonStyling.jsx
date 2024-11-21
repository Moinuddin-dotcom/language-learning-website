import React from 'react'
import { Link } from 'react-router-dom';

const ChildOfLessonStyling = ({ cards }) => {
  const { pronunciation, word, Lesson_no, meaning, part_of_speech, difficulty, when_to_say, example } = cards;
  return (
    <div>

      <div className="card lg:card-side shadow-xl  border-2 p-5 gap-5 text-white mb-5">
        <div className='lg:w-[400px] rounded-xl border-2 flex justify-center items-center font-bold text-4xl bg-[#0C5776] '>
          {word}
        </div>
        <div className="space-y-3">

          <p>Meaning: {meaning}</p>
          <p>Pronunciation: {pronunciation}</p>
          <p>Part of speech: {part_of_speech}</p>
          <button className='btn bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white' onClick={() => document.getElementById('my_modal_4').showModal()}>When to say!</button>
        </div>
      </div>
      <div className="">
        <form method="dialog">
          <Link to={`/learning`} className="btn bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white">Back to Lesson</Link>
        </form>
      </div>
      <dialog id="my_modal_4" className="modal">
        <div className="modal-box w-11/12 max-w-5xl bg-[#0C5776] text-white text-center">
          <h3 className="font-bold text-4xl">{word}</h3>
          <p className="py-4">Meaning: {meaning}</p>
          <p className="py-4">When to say: {when_to_say}</p>
          <p className="py-4">Some example: {example}</p>
          <div className="">
            <form method="dialog">
              {/* if there is a button, it will close the modal */}
              <button className="btn btn-wide bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white">Close</button>
            </form>
          </div>

        </div>
      </dialog>
    </div>
  )
}

export default ChildOfLessonStyling
