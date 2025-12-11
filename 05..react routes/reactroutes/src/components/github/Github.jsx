import React, { useEffect, useState } from 'react'
import { useLoaderData } from "react-router-dom"

function Github() {
    const data = useLoaderData()
    // const [data, setData] = useState({})
    // useEffect(() => {
    //     fetch("https://api.github.com/users/hiteshchoudhary")
    //         .then((res) => res.json())
    //         .then((res) => setData(res))
    // }, [])

    return (
        <>
            <div className="bg-gray-700 text-white font-bold text-center p-6">Github followers: {data.followers}

                <img src={data.avatar_url} alt="" width={200} className='rounded-2xl' />
            </div>
        </>
    )
}

export default Github


async function githubInfoLoader() {
    const response = await fetch("https://api.github.com/users/hiteshchoudhary")
    return response.json()
}


export { githubInfoLoader }