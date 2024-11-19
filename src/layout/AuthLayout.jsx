import React from 'react'
import { Outlet } from 'react-router-dom'
import Nav from '../layouteComponents/Nav'

const AuthLayout = () => {
    return (
        <div>
            <nav>
                <Nav />
            </nav>
            <Outlet />
        </div>
    )
}

export default AuthLayout
