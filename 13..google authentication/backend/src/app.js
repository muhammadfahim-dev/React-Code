import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
import session from "express-session"
import passport from "passport"
import keys from "./config/keys.js"
import ConfigurePassport from "./passport/googleStrategy.js"

const app = express()

app.use(express.urlencoded({ extended: true, limit: "16kb" }))
app.use(express.json({ limit: "16kb" }))
app.use(express.static("./public"))
app.use(cookieParser())
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))


// session
app.use(session({
    secret: keys.jwtSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV !== "development",
        sameSite: process.env.NODE_ENV === "development" ? "none" : "lax",
        maxAge: 24 * 60 * 60 * 1000
    }
}))

// passport
app.use(passport.initialize())
app.use(passport.session())
ConfigurePassport(passport)


// import routes
import userRouter from "./routes/user.routes.js"

// register rouets
app.use("/auth", userRouter)

export default app