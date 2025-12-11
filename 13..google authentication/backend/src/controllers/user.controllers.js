import jwt from "jsonwebtoken"
import keys from "../config/keys.js"


const googleCallback = (req, res) => {
    const { _id, dispalyName, email } = req.user
    const payload = { id: _id, dispalyName, email }

    const token = jwt.sign(payload, keys.jwtSecret, { expiresIn: "7d" })

    return res
        .cookie("token", token, { httpOnly: true, sameSite: "lax" })
        .redirect(`${keys.frontendURL}/dashboard`)
}


const logoutUser = (req, res) => {
    return res
        .clearCookie("token")
        .redirect(keys.frontendURL)
}


export { googleCallback, logoutUser }