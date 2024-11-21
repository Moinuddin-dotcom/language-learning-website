import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../Provider/AuthProvider'
import toast, { Toaster } from 'react-hot-toast';
import { FaRegEye } from 'react-icons/fa';
import { RiEyeCloseLine } from 'react-icons/ri';
import socialbg from "../../sitePicture/social.jpg"
import { Helmet } from 'react-helmet-async';

const Register = () => {
    const { creatUser, setUser, updateUserProfile, handleGoolgeLogIn } = useContext(AuthContext)
    const [error, setError] = useState({})
    const navigate = useNavigate()
    const [showPassword, setShowPassword] = useState(false);

    const handleGoolge = () => {
        handleGoolgeLogIn()
            .then((result) => {
                // console.log(result.user)
                setUser(result.user)
                navigate("/")
            })
            .catch((error) => {
                console.log("ERROR", error)
                setUser(null);
            })
    }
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
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{6,}$/;
        if (!passwordRegex.test(password)) {
            setError(toast.error('Use a special password'));
            return
        }
        // console.log({ name, photo, email, password })


        creatUser(email, password)
            .then(result => {
                const user = result
                // console.log("New user created", user)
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
        <div className='bg-gradient-to-b from-[#0C5776] from-10% via-[#F8DAD0] via-30% to-[#001C44] to-90% text-white'>
            <Toaster />
            <Helmet>
                <title>Lingo Bingo | Register</title>
            </Helmet>
            <main className='min-h-screen md:flex justify-center items-center gap-10'>
                <div className="card w-full max-w-xl shrink-0 shadow-2xl p-10 border">
                    <h1 className='text-center btn rounded-none bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white'> Register in Dashboard</h1>
                    <form onSubmit={handleRegisterFrom} className="card-body">
                        {/* name */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Name</span>
                            </label>
                            <input type="text" name='name' placeholder="name" className="input input-bordered text-black" required />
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
                            <input type="text" name='photo' placeholder="PhotoURL" className="input input-bordered text-black" required />
                        </div>
                        {/* email */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Email</span>
                            </label>
                            <input type="email" name='email' placeholder="email" className="input input-bordered text-black" required />
                        </div>
                        {/* Password */}
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Password</span>
                            </label>
                            <input type={showPassword ? "text" : "password"} name='password' placeholder="password" className="input input-bordered text-black" required />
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
                            <button className="btn bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white">Register</button>
                        </div>
                        <div>
                            <p className="text-center text-white">Allready have an account?
                                <Link to={"/auth/login"} className="link link-hover text-green-600 font-semibold ml-2">Log in</Link>
                            </p>
                        </div>
                    </form>
                </div>
                <div className="divider lg:divider-horizontal">OR</div>
                {/* Social */}
                <div className="card bg-base-100 image-full w-96 shadow-xl">
                    <figure>
                        <img
                            src={socialbg}
                            alt="icon" />
                    </figure>
                    <div className="card-body flex justify-center items-center">
                        <h2 className=" text-center text-2xl font-bold">Social</h2>
                        <button onClick={handleGoolge} className="btn bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white w-full">Log in with google</button>

                    </div>
                </div>
            </main>
        </div>
    )
}

export default Register
