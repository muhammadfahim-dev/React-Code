import React from 'react'
import { useParams } from "react-router-dom"

function User() {

    const { userId } = useParams()

    return (
        <div className='bg-gray-700 p-4 text-2xl font-bold text-white text-center'>

            userId : {userId}

        </div>
    )
}

export default User 