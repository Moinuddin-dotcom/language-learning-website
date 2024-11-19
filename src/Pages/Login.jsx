import React from 'react'
import { Link } from 'react-router-dom'

const Login = () => {
    return (
        <div>

            <main className='min-h-screen flex justify-center items-center'>
                <div className="card bg-base-100 w-full max-w-xl shrink-0 shadow-2xl p-10">
                    <h1 className='text-center'> Log in Dashboard</h1>
                    <form className="card-body">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Email</span>
                            </label>
                            <input type="email" placeholder="email" className="input input-bordered" required />
                        </div>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Password</span>
                            </label>
                            <input type="password" placeholder="password" className="input input-bordered" required />
                            <label className="label">
                                <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
                            </label>
                        </div>
                        <div className="form-control mt-6">
                            <button className="btn btn-primary">Login</button>
                        </div>
                        <div>
                            <p className="text-center text-gray-600">Don't have an account?
                                <Link to={"/auth/register"} className="link link-hover">Register</Link>
                            </p>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    )
}

export default Login
