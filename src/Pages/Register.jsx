import React from 'react'
import { Link } from 'react-router-dom'

const Register = () => {
    return (
        <div>
            <main className='min-h-screen flex justify-center items-center'>
                <div className="card bg-base-100 w-full max-w-xl shrink-0 shadow-2xl p-10">
                    <h1 className='text-center'> Register in Dashboard</h1>
                    <form className="card-body">
                        {/* name */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Name</span>
                            </label>
                            <input type="text" placeholder="name" className="input input-bordered" required />
                        </div>
                        {/* photoURL */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">PhotoURL</span>
                            </label>
                            <input type="text" placeholder="PhotoURL" className="input input-bordered" required />
                        </div>
                        {/* email */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Email</span>
                            </label>
                            <input type="email" placeholder="email" className="input input-bordered" required />
                        </div>
                        {/* Password */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Password</span>
                            </label>
                            <input type="password" placeholder="password" className="input input-bordered" required />
                            {/* <label className="label">
                                <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
                            </label> */}
                        </div>
                        {/* <button></button> */}
                        <div className="form-control mt-6">
                            <button className="btn btn-primary">Register</button>
                        </div>
                        <div>
                            <p className="text-center text-gray-600">Allready have an account?
                                <Link to={"/auth/login"} className="link link-hover">Log in</Link>
                            </p>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    )
}

export default Register
