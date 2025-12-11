import passport from "passport"
import { User } from "../models/user.model.js"


const registerUser = async (req, res) => {
    const { username, email, password } = req.body
    try {
        const existedUser = await User.findOne({ username })
        if (existedUser) {
            return res.status(400).json({ message: "User Already Exists" })
        }

        const newUser = await User.create({
            username,
            email,
            password
        })

        return res.status(201).json({ message: "User Registered", user: newUser })
    } catch (error) {
        return res.status(500).json({ message: "Server Error" })
    }
}

const LoginUser = passport.authenticate("local", (req, res) => {
    return res.status(200).json({ message: "Login successfully", user: req.user.username })
})

const LogoutUser = (req, res) => {
    req.logout(err => {
        if (err) return res.status(500).json({ message: "Logout Failed" })

        return res.status(200).json({ message: "Loged Out" })
    })
}

const getCurrentUser = (req, res) => {
    if (req.isAuthenticated()) {
        return res.status(200).json({ user: req.user })
    }

    return res.status(401).json({ message: "Not Authenticated" })
}


export { registerUser, LoginUser, LogoutUser, getCurrentUser }