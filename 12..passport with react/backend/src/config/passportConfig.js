import { Strategy as localStrategy } from "passport-local"
import { User } from "../models/user.model.js"


function configurePassport(passport) {
    // local strategy
    passport.use(
        new localStrategy(async (username, password, done) => {
            try {

                const user = await User.findOne({ username })
                if (!user) return done(null, false, { message: "Invalid username" })

                const isMatch = await user.isPasswordMatch(password)
                if (!isMatch) return done(null, false, { message: "Invalid Password" })

                return done(null, user)

            } catch (error) {
                return done(error)
            }
        })
    )

    // serialize User
    passport.serializeUser((user, done) => {
        done(null, user.id)
    })

    // deserialize User
    passport.deserializeUser(async (id, done) => {
        try {
            const user = await User.findById(id)
            done(null, user)
        } catch (error) {
            done(error, null)
        }
    })
}

export default configurePassport
