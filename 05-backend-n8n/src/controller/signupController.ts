import { type Request, type Response } from "express";
import bcrypt from "bcrypt";
import { pool } from "../config/dbConfig.js";

// simple signup
export const signupController = async (req: Request, res: Response) => {
  const { username, email, password } = req.body;

  // TODO: validate input using zod
  try {
    // check if this user already exist in the database or not
    const { rows } = await pool.query(
      `SELECT * FROM user_schema.users WHERE email = $1;`,
      [email]
    );

    if (rows.length !== 0) {
      // user already exist
      return res
        .status(400)
        .json({ message: "username already exists, try signing in!" });
    }

    // hash the password
    const hashedPassword = await bcrypt.hash(password, 10);
    const values = [username, email, hashedPassword];

    // add it to the database
    const { rows: insertedUser } = await pool.query(
      `INSERT INTO user_schema.users (username, email, password) 
     VALUES ($1, $2, $3) RETURNING *;`,
      values
    );

    const newUser = insertedUser[0];

    res.status(200).json({
      message: "You have registered successfully.",
      userId: newUser.id,
    });
  } catch (error) {
    console.error("server error", error);
    res.status(500).json({ error, message: "server error" });
  }
};
