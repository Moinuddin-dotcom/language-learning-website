import React from 'react'
import Head from '../layouteComponents/Head'
import Nav from '../layouteComponents/Nav'
import Hero from '../layouteComponents/Hero'
import Footer from '../layouteComponents/Footer'
import { Outlet } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

const Home = () => {
    // console.log(import.meta.env.VITE_a)
    return (
        <div>
            <Helmet>
                <title>Lingo Bingo | Home</title>
            </Helmet>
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
                <Outlet />
            </section>
            <footer>
                <Footer />
            </footer>
        </div>
    )
}

export default Home
