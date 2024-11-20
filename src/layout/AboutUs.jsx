import React from 'react'
import Nav from '../layouteComponents/Nav'
import Footer from '../layouteComponents/Footer'
import { Helmet } from 'react-helmet-async'

const AboutUs = () => {
    return (
        <div className='bg-gradient-to-b from-[#2D99AE] to-[#001C44] text-white'>
            <Helmet>
                <title>Lingo Bingo | AboutUs</title>
            </Helmet>
            <nav>
                <Nav />
            </nav>
            <main className='min-h-screen px-[10vw] md:px-[20vw] pb-10 space-y-5'>
                <h1 className='text-center font-bold text-4xl my-8'>How Users Can Learn Vocabulary</h1>
                <div className='space-x-4'>
                    <button className="btn-sm bg-gradient-to-b from-[#2D99AE] to-[#001C44] text-white rounded-full underline">
                        Interactive Vocabulary Modules:
                    </button>
                    <span>
                        Lingo Bingo offers categorized lessons that group words by topics (e.g., food, travel, emotions) or levels (easy, medium, difficult).
                        Each lesson introduces users to new words with meanings, pronunciations, and examples in context.
                    </span>
                </div>
                <div className='space-x-4'>
                    <button className="btn-sm bg-gradient-to-b from-[#2D99AE] to-[#001C44] text-white rounded-full underline">
                        Gamified Learning:
                    </button>
                    <span>
                        Incorporate engaging games like flashcards, quizzes, and matching exercises to reinforce word retention.
                        Reward systems like points, badges, and streaks motivate users to consistently practice.
                    </span>
                </div>
                <div className='space-x-4'>
                    <button className="btn-sm bg-gradient-to-b from-[#2D99AE] to-[#001C44] text-white rounded-full underline">
                        Contextual Learning:
                    </button>
                    <span>
                        Words are paired with examples and when-to-use scenarios, allowing users to understand the practical application of vocabulary in real-life conversations.
                    </span>
                </div>
                <div className='space-x-4'>
                    <button className="btn-sm bg-gradient-to-b from-[#2D99AE] to-[#001C44] text-white rounded-full underline">
                        Audio and Visual Support:
                    </button>
                    <span>
                        Pronunciations in native accents help users grasp the correct pronunciation.
                        Visual cues such as images and icons associated with words enhance memory retention.
                    </span>
                </div>
                <div className='space-x-4'>
                    <button className="btn-sm bg-gradient-to-b from-[#2D99AE] to-[#001C44] text-white rounded-full underline">
                        Progress Tracking:
                    </button>
                    <span>
                        Personalized dashboards show lesson completion, daily goals, and areas to improve, enabling users to track their progress effectively.
                    </span>
                </div>
                <div className='space-x-4'>
                    <button className="btn-sm bg-gradient-to-b from-[#2D99AE] to-[#001C44] text-white rounded-full underline">
                        Multilingual Support:
                    </button>
                    <span>
                        The platform offers vocabulary from multiple languages, including Turkish, Italian, and others, allowing users to explore diverse linguistic landscapes.
                    </span>
                </div>
                <div className='space-x-4'>
                    <button className="btn-sm bg-gradient-to-b from-[#2D99AE] to-[#001C44] text-white rounded-full underline">
                        Customizable Learning Paths:
                    </button>
                    <span>
                        Users can select their difficulty level and focus on lessons tailored to their goals, whether for travel, work, or general communication.
                        By transforming vocabulary building into a playful and structured activity, Lingo Bingo ensures that users not only learn new words but also retain them effectively while building confidence in their language abilities.
                    </span>
                </div>


















            </main>
            <footer>
                <Footer />
            </footer>
        </div>
    )
}

export default AboutUs
