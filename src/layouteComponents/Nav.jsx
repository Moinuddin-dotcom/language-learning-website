import React, { useContext } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AuthContext } from '../Provider/AuthProvider'
import 'animate.css';

const Nav = () => {
    const { user, logOut } = useContext(AuthContext)
    const navLinks = <>
        <li className='font-semibold'> <NavLink to={"/"} >Home</NavLink></li>
        <li className='font-semibold'> <NavLink to={"/learning"} >Start learning</NavLink></li>
        <li className='font-semibold'> <NavLink to={"/tutorial"} >Tutorials</NavLink></li>
        <li className='font-semibold'> <NavLink to={"/about"} >About us</NavLink></li>
        {
            user && user?.email && <li className='font-semibold'> <NavLink to={"/profile"} >My profile</NavLink></li>
        }
    </>
    return (
        <div className="navbar bg-base-100 max-w-[90vw] mx-auto">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
                        {navLinks}
                    </ul>
                </div>
                <Link to={"/"} className=" text-xl font-bold text-orange-600 animate__animated animate__bounce ">
                
                    Lingo Bingo</Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {navLinks}
                </ul>
            </div>
            <div className="navbar-end space-x-2">
                {user && user?.email ?
                    <div className='photo'>
                        <img className='w-10 rounded-full' src={user?.photoURL} alt="" />
                    </div>
                    : ""
                }
                {/* <div className="email btn">{user?.email}</div> */}
                {
                    user && user?.email ?
                        <button onClick={logOut} className="btn">Log out</button>
                        :
                        <Link to={"/auth/login"} className="btn">Log in</Link>
                }
                {/* <Link to={"/auth/login"} className="btn">Log in</Link> */}
            </div>
        </div>
    )
}

export default Nav
