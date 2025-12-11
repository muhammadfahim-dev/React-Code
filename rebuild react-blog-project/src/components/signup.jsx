import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'
import autherService from '../appwrite/auth.service'
import { login } from '../store/authSlice'
import { Button, Input, Logo } from "./index"

function signup() {

    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { register, handleSubmit } = useForm()
    const [error, setError] = useState("")

    const onSubmit = async (data) => {
        try {
            setError("")

            const userData = await autherService.createAccount(data)
            if (userData) {
                dispatch(login(userData))
                navigate("/")
            }
        } catch (error) {
            setError(error.message || "signup user :: error ", error)
        }
    }

    return (
        <div className="flex items-center justify-center">
            <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>
                <div className="mb-2 flex justify-center">
                    <span className="inline-block w-full max-w-[100px]">
                        <Logo width="100%" />
                    </span>
                </div>
                <h2 className="text-center text-2xl font-bold leading-tight">Sign up to create account</h2>
                <p className="mt-2 text-center text-base text-black/60">
                    Already have an account?&nbsp;
                    <Link
                        to="/login"
                        className="font-medium text-primary transition-all duration-200 hover:underline"
                    >
                        Sign In
                    </Link>
                </p>
                {error && <p className="text-red-600 mt-8 text-center">{error}</p>}

                <form onSubmit={handleSubmit(onSubmit)}>
                    <Input
                        type='text'
                        placeholder="Full Name"
                        className='my-5'
                        {...register("name", {
                            required: true
                        })}
                    />

                    <Input
                        type='email'
                        placeholder="Email"
                        className='mb-5'
                        {...register("email", {
                            required: true,
                            pattern: {
                                value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
                                message: "entered email is invalid"
                            }
                        })}
                    />

                    <Input
                        type='password'
                        placeholder="Password"
                        className='mb-5'
                        {...register("password", {
                            required: true,
                            min: 8
                        })}
                    />

                    <Button type='submit' className='w-full cursor-pointer'>create account</Button>
                </form>

            </div>

        </div>
    )
}

export default signup