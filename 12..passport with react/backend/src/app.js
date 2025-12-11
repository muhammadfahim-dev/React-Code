import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
import session from "express-session"
import passport from "passport"
import MongoStore from "connect-mongo"
import configurePassport from "./config/passportConfig.js"
import dotenv from "dotenv"


dotenv.config({
    path: "./.env"
})

const app = express()

// express middlewares
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cookieParser())
app.use(express.static("./public"))
// app.use(cors({
//     origin: process.env.CORS_ORIGIN,
//     credentials: true
// }))


// session
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        maxAge: 24 * 60 * 60 * 1000
    }
}))

// passport 
app.use(passport.initialize())
app.use(passport.session())
configurePassport(passport)


// import routes
import userRouter from "./routes/user.routes.js"

// register routes
app.use("/api/v1/user", userRouter)


export { app }