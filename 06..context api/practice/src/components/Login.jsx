import React, { useContext, useState } from 'react'
import UserContext from "../context/UserContext.js"

function Login() {

    const [username, setUsername] = useState('')
    const [password, SetPassword] = useState('')

    const { setUser } = useContext(UserContext)

    const handleSubmit = (e) => {
        e.preventDefault()

        setUser({ username, password })
    }

    return (
        <div>
            <input
                type="text"
                placeholder='username'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />

            <input
                type="text"
                placeholder='password'
                value={password}
                onChange={(e) => SetPassword(e.target.value)}
            />
            <button onClick={handleSubmit}>submit</button>
        </div>
    )
}

export default Login