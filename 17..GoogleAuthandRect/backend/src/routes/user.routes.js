import express from "express";
import passport from "passport";
import { logout, sendToken } from "../controllers/user.controllers.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

router
  .route("/google")
  .get(passport.authenticate("google", { scope: ["profile", "email"] }));

router
  .route("/google/callback")
  .get(passport.authenticate("google", { failureMessage: "/" }), sendToken);

router.route("/logout").get(logout);
router.route("/me").get(authMiddleware, (req, res) => {
  return res.status(200).json({ user: req.user });
});

export default router;
