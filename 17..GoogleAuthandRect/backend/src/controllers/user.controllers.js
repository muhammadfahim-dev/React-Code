import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

const sendToken = async (req, res) => {
  try {
    const { _id, displayName, email } = req.user;
    const payload = { id: _id, displayName, email };

    const token = jwt.sign(payload, "fahim!!1122", { expiresIn: "7d" });

    if (!token) {
      return res.status(500).json({ message: "Server Error" });
    }

    return res
      .cookie("token", token, {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .redirect("http://localhost:5173/dashboard")
  } catch (error) {
    return res.status(500).json({ message: "Server Error" });
  }
};

const logout = async (req, res) => {
  return res
    .status(200)
    .clearCookie("token")
    .json({ message: "user loged out sucessfully" });
};

export { sendToken, logout };
