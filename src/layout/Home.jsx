import React from 'react'
import Head from '../layouteComponents/Head'
import Nav from '../layouteComponents/Nav'
import Hero from '../layouteComponents/Hero'
import Footer from '../layouteComponents/Footer'

const Home = () => {
    return (
        <div>
            <header>
                <Head />
            </header>
            <nav>
                <Nav />
            </nav>
            <main>
                <Hero />
            </main>
            <section>
                Here is outlet section
            </section>
            <footer>
                <Footer />
            </footer>
        </div>
    )
}

export default Home
