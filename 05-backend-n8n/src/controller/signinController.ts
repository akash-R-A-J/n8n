import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../config/dbConfig.js";

export const signinController = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  // TODO: add input validation here using zod

  try {
    // get the user
    const { rows: users } = await pool.query(
      `SELECT * FROM user_schema.users WHERE email = $1`,
      [email]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: "Wrong username or password." });
    }

    // check for user password
    const user = users[0];
    const matched = await bcrypt.compare(password, user.password);
    if (!matched) {
      return res.status(403).json({ message: "Wrong username or password." });
    }

    // payload, jwt_secret
    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET as string,
      {
        expiresIn: "2h",
      }
    );

    res.status(200).json({
      message: "user signed in successfully.",
      token,
      userId: user.id,
    });
  } catch (error) {
    console.log("server error", error);
    res.status(500).json({ message: "server error" });
  }
};
