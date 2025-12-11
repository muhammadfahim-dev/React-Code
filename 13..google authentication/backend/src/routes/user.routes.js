import express from "express"
import { googleCallback, logoutUser } from "../controllers/user.controllers.js"
import passport from "passport"

const router = express.Router()

router.route("/google").get(passport.authenticate("google", { scope: ["profile", "email"] }))

router.route("/google/callback").get(passport.authenticate("google", { failureRedirect: "/" }), googleCallback)

router.route("/logout").get(logoutUser)

export default router