import React from 'react'
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const ChildOfLessonStyling = ({ cards }) => {
  const { pronunciation, word, Lesson_no, meaning, part_of_speech, difficulty, when_to_say, example } = cards;
  return (
    <div>

      {/* <div className="card lg:card-side bg-base-100 shadow-xl  border-2 p-5 gap-5 hover:from-orange-500 bg-gradient-to-r hover:to-emerald-500 hover:text-white "> */}
      <div className="card lg:card-side bg-base-100 shadow-xl  border-2 p-5 gap-5  ">

        {/* <Helmet>
          <title>Lesson</title>
        </Helmet> */}
        {/* <div className='lg:w-[400px] rounded-xl flex justify-center items-center font-bold text-4xl bg-gradient-to-r from-indigo-500 from-10% via-sky-500 via-30% to-emerald-500 to-90% hover:from-pink-500 hover:to-orange-500 text-white'>
          {word}
        </div> */}

        <div className='lg:w-[400px] rounded-xl border-2 flex justify-center items-center font-bold text-4xl '>
          {word}
        </div>
        <div className="">
          <h2 className="card-title">You are in Lesson no: {Lesson_no}</h2>
          {/* <h2>{country}: language</h2> */}
          <p>Meaning: {meaning}</p>
          <p>Pronunciation: {pronunciation}</p>
          <p>Part of speech: {part_of_speech}</p>
          {/* <p>Word level: {difficulty}</p> */}
          {/* <p>Some example: {example}</p> */}
          <button className='btn' onClick={() => document.getElementById('my_modal_4').showModal()}>When to say!</button>
          {/* <div className="card-actions justify-end">
            <Link to={`/`} className="btn btn-primary">Listen</Link>
          </div> */}
        </div>

      </div>
      {/* You can open the modal using document.getElementById('ID').showModal() method */}
      {/* <button className="btn hidden" onClick={() => document.getElementById('my_modal_4').showModal()}>open modal</button> */}
      <dialog id="my_modal_4" className="modal">
        <div className="modal-box w-11/12 max-w-5xl">
          <h3 className="font-bold text-lg">{word}</h3>
          <p className="py-4">Meaning: {meaning}</p>
          <p className="py-4">When to say: {when_to_say}</p>
          <p className="py-4">Some example: {example}</p>
          <div className="modal-action">
            <form method="dialog">
              {/* if there is a button, it will close the modal */}
              <Link to={`/learning`} className="btn">Back to Lesson</Link>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  )
}

export default ChildOfLessonStyling
