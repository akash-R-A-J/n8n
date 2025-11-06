import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

declare module "express-serve-static-core" {
  interface Request {
    userId?: string;
  }
}

export const auth = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.token;
  if (!token) {
    return res.status(403).json({ message: "token not found" });
  }

  const decoded = jwt.verify(token.toString(), process.env.JWT_SECRET as string) as {
    userId: string;
  };
  if (!decoded || !decoded.userId) {
    return res.status(403).json({ message: "invalid token" });
  }

  req.userId = decoded.userId;

  next();
};
