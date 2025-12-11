import React from 'react'
import authService from "../../appwrite/auth.service.js"
import { useDispatch } from 'react-redux'
import { logout } from "../../store/authSlice.js"

function Logout() {

    const dispatch = useDispatch()
    const logoutHandler = () => {
        authService.logout().then(() => dispatch(logout))
    }

    return (
        <button
        onClick={logoutHandler}
        className='text-white mx-5'
        >logout</button>
    )
}

export default Logout