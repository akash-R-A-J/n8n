import type { Request, Response } from "express";
import { pool } from "../config/dbConfig.js";

export const addCredentialController = async (req: Request, res: Response) => {
  const { title, platform, data } = req.body; // title should be unique for each credentials
  const userId = req.userId;

  try {
    const { rows } = await pool.query(
      `SELECT * FROM credential_schema.credential WHERE user_id = $1 AND title = $2;`,
      [userId, title]
    );

    // credential already exists, update it
    if (rows.length !== 0) {
      console.log("updating credential...");
      const { rows: creds } = await pool.query(
        `UPDATE credential_schema.credential SET data = $1 WHERE user_id = $2 AND title = $3 RETURNING *`,
        [data, userId, title]
      );

      return res.status(200).json({
        message: "your credential updated successfully.",
        credential: creds[0],
      });
    }

    // else create a new credential row
    console.log("adding credentials...");
    const { rows: credentials } = await pool.query(
      `INSERT INTO credential_schema.credential 
        (user_id, title, platform, data) 
        VALUES ($1, $2, $3, $4) RETURNING *;
        `,
      [userId, title, platform, data]
    );

    if (credentials.length === 0) {
      return res
        .status(403)
        .json({ message: "error adding credentials.", credentials: {} });
    }

    res.status(200).json({
      message: "credential added successfully.",
      credential: credentials[0],
    });
  } catch (error) {
    console.error("server error", error);
    res.status(500).json({ message: "server error", error });
  }
};
