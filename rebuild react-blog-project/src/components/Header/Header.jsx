import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from "react-redux"
import { Link } from 'react-router-dom'
import Logout from './Logout.jsx'

function Header() {

    const navigate = useNavigate()
    const userStatus = useSelector((state) => state.auth.status)

    const navButtons = [
        {
            name: "Home",
            path: "/",
            active: true
        },
        {
            name: "About",
            path: "/about",
            active: true
        },
        {
            name: "Log In",
            path: "/login",
            active: !userStatus
        },
        {
            name: "Sign Up",
            path: "/signup",
            active: !userStatus
        },
    ]

    return (
        <>
            <div className="w-full py-5 bg-black text-white ">
                <div className="flex justify-between content-center gap-2">
                    <div className="">LOGO</div>
                    <div>
                        <ul className='flex gap-5 content-center mr-10'>
                            {
                                navButtons.map(item => item.active ? (
                                    <li key={item.name} >
                                        <button
                                            onClick={() => navigate(item.path)}
                                        >{item.name}</button>
                                    </li>
                                ) : null)
                            }
                            {
                                userStatus && <Logout />
                            }
                        </ul>

                    </div>
                </div>
            </div>
        </>
    )
}

export default Header