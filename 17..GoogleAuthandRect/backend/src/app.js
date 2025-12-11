import express from "express";
import cookieParser from "cookie-parser";
import session from "express-session";
import passport from "passport";
import { passportConfig } from "./config/passportConfig.js";

const app = express();

app.use(express.urlencoded());
app.use(express.json());
app.use(express.static("./public"));
app.use(cookieParser());

// session
app.use(
  session({
    secret: "fahim11",
    resave: false,
    saveUninitialized: false,
  })
);

// passport
app.use(passport.initialize());
app.use(passport.session());
passportConfig(passport);

// import Routes
import userRouter from "./routes/user.routes.js";

// register Routes
app.use("/auth", userRouter);

export default app;
