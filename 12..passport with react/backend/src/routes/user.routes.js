import express from "express"
import { LoginUser, LogoutUser, getCurrentUser, registerUser } from "../controllers/user.controllers.js"

const router = express.Router()

router.route("/register").post(registerUser)
router.route("/login").post(LoginUser)
router.route("/logout").get(LogoutUser)
router.route("/getUser").get(getCurrentUser)

export default router