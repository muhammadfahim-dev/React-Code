import jwt, { decode } from "jsonwebtoken";
import { User } from "../models/user.model.js";

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: "Not Authenticated" });
    }

    const decodedToken = jwt.verify(token, "fahim!!1122");
    const email = decodedToken.email;

    const user = await User.findOne({ email });

    req.user = user;
    next();
  } catch (error) {
    return res.status(500).json({ message: "Server Error" });
  }
};

export { authMiddleware };
