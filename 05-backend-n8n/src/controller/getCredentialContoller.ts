import type { Request, Response } from "express";
import { pool } from "../config/dbConfig.js";

// returns all the credentials of an user based on the userId
export const getCredentialController = async (req: Request, res: Response) => {
  const userId = req.userId;

  try {
    const { rows: credentials } = await pool.query(
      `SELECT * FROM credential_schema.credential WHERE user_id = $1;`,
      [userId]
    );

    res.status(200).json({ message: "here are your credentials", credentials });
  } catch (error) {
    console.error("server error", error);
    res.status(500).json({ message: "server error", error });
  }
};
