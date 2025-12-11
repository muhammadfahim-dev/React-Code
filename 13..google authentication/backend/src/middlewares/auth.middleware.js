import jwt from "jsonwebtoken"
import keys from "../config/keys"


const protect = (req, res, next) => {
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({ message: "Not Authenticated" })
    }

    try {
        const decodeUser = jwt.verify(token, keys.jwtSecret)
        req.user = decodeUser

        next()
    } catch (error) {
        return res.status(401).json({ message: "Invalid Token" })
    }
}


export { protect }