import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../Provider/AuthProvider'
import toast, { Toaster } from 'react-hot-toast';
import { FaRegEye } from 'react-icons/fa';
import { RiEyeCloseLine } from 'react-icons/ri';

const Register = () => {
    const { creatUser, setUser, updateUserProfile } = useContext(AuthContext)
    const [error, setError] = useState({})
    const navigate = useNavigate()
    const [showPassword, setShowPassword] = useState(false);
    const handleRegisterFrom = (e) => {
        e.preventDefault();
        const form = new FormData(e.target)
        const name = form.get("name")
        if (name.length < 5) {
            setError({ ...error, name: "Atleast 5 character" })
            toast.error('Use valid name')
            return
        }
        const photo = form.get("photo")
        const email = form.get("email")
        const password = form.get("password")
        if (password.length < 6) {
            setError({ ...error, password: "Password should be at least 6 characters or long." })
            toast.error('Use meaningful password')
            return
        }
        console.log({ name, photo, email, password })


        creatUser(email, password)
            .then(result => {
                const user = result
                console.log("New user created", user)
                toast.success('User registered successfully')
                setUser(user)
                updateUserProfile({ displayName: name, photoURL: photo })
                    .then(() => {
                        // console.log("User profile updated", result)
                        // toast.success('Profile updated successfully')
                        navigate("/auth/login")
                    })
                    .catch(err => {
                        console.log(err.message)
                    })
            })
            .catch(error => {
                console.log("Error creating user", error.message)
            })
    }



    return (
        <div>
            <Toaster />
            <main className='min-h-screen flex justify-center items-center'>
                <div className="card bg-base-100 w-full max-w-xl shrink-0 shadow-2xl p-10">
                    <h1 className='text-center'> Register in Dashboard</h1>
                    <form onSubmit={handleRegisterFrom} className="card-body">
                        {/* name */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Name</span>
                            </label>
                            <input type="text" name='name' placeholder="name" className="input input-bordered" required />
                        </div>
                        {
                            error.name &&
                            <p className="text-red-500 text-xs">{error.name}</p>

                        }
                        {/* photoURL */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">PhotoURL</span>
                            </label>
                            <input type="text" name='photo' placeholder="PhotoURL" className="input input-bordered" required />
                        </div>
                        {/* email */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Email</span>
                            </label>
                            <input type="email" name='email' placeholder="email" className="input input-bordered" required />
                        </div>
                        {/* Password */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Password</span>
                            </label>
                            <input type={showPassword ? "text" : "password"} name='password' placeholder="password" className="input input-bordered" required />
                            <button
                                onClick={() => setShowPassword(!showPassword)}
                                className="btn btn-sm absolute right-20 bottom-[192px]">
                                {
                                    showPassword ? <FaRegEye /> : <RiEyeCloseLine />
                                }
                            </button>
                        </div>
                        {
                            error.password &&
                            <p className="text-red-500 text-xs">{error.password}</p>
                        }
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
