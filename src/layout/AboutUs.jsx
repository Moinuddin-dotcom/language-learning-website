import React from 'react'
import Nav from '../layouteComponents/Nav'
import Footer from '../layouteComponents/Footer'
import { Helmet } from 'react-helmet-async'

const AboutUs = () => {
    return (
        <div>
            <Helmet>
                <title>Lingo Bingo | AboutUs</title>
            </Helmet>
            <nav>
                <Nav />
            </nav>
            <main>
                How Users Can Learn Vocabulary
                Interactive Vocabulary Modules:

                Lingo Bingo offers categorized lessons that group words by topics (e.g., food, travel, emotions) or levels (easy, medium, difficult).
                Each lesson introduces users to new words with meanings, pronunciations, and examples in context.
                Gamified Learning:

                Incorporate engaging games like flashcards, quizzes, and matching exercises to reinforce word retention.
                Reward systems like points, badges, and streaks motivate users to consistently practice.
                Contextual Learning:

                Words are paired with examples and when-to-use scenarios, allowing users to understand the practical application of vocabulary in real-life conversations.
                Audio and Visual Support:

                Pronunciations in native accents help users grasp the correct pronunciation.
                Visual cues such as images and icons associated with words enhance memory retention.
                Progress Tracking:

                Personalized dashboards show lesson completion, daily goals, and areas to improve, enabling users to track their progress effectively.
                Multilingual Support:

                The platform offers vocabulary from multiple languages, including Turkish, Italian, and others, allowing users to explore diverse linguistic landscapes.
                Customizable Learning Paths:

                Users can select their difficulty level and focus on lessons tailored to their goals, whether for travel, work, or general communication.
                By transforming vocabulary building into a playful and structured activity, Lingo Bingo ensures that users not only learn new words but also retain them effectively while building confidence in their language abilities.
            </main>
            <footer>
                <Footer />
            </footer>
        </div>
    )
}

export default AboutUs
