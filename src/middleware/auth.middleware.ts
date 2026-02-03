import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import User from "../modules/auth/model/user";

const JWT_SECRET = process.env.JWT_SECRET!;

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];

  const decoded = jwt.verify(token, JWT_SECRET) as any;
  const user = await User.findById(decoded.id);

  if (!user) {
    return res.status(401).json({ message: "User not found" });
  }

  // 🔥 INI KUNCINYA
  if (user.lastLogoutAt && decoded.iat * 1000 < user.lastLogoutAt.getTime()) {
    return res.status(401).json({ message: "Token expired (logged out)" });
  }

  req.user = {
    id: user._id,
    email: user.email
  };

  next();
};
