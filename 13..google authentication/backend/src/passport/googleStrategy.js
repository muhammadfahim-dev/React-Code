import { Strategy as googleStrategy } from "passport-google-oauth20"
import mongoose from "mongoose"
import { User } from "../model/user.model.js"
import keys from "../config/keys.js"


function ConfigurePassport(passport) {
    passport.use(
        // google Strategy
        new googleStrategy(
            {
                clientID: keys.googleClientID,
                clientSecret: keys.googleClientSecret,
                callbackURL: "/auth/google/callback"
            },
            async (accessToken, refreshToken, profile, done) => {
                const newUser = {
                    googleId: profile.id,
                    displayName: profile.displayName,
                    email: profile.emails[0].value
                }

                try {
                    const user = await User.findOne({ googleId })
                    if (user) {
                        done(null, user)
                    } else {
                        user = await User.create(newUser)
                        done(null, user)
                    }
                } catch (error) {
                    done(error, null)
                }
            }
        )
    )

    passport.serializeUser((user, done) => {
        done(null, user.id)
    })

    passport.deserializeUser(async (id, done) => {
        try {
            const user = await User.findById(id)
            done(null, user)
        } catch (error) {
            done(error, null)
        }
    })
}


export default ConfigurePassport