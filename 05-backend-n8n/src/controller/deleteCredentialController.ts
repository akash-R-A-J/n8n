import type { Request, Response } from "express";
import { pool } from "../config/dbConfig.js";

export const deleteCredentialController = async (
  req: Request,
  res: Response
) => {
  const { credentialId } = req.body;
  const userId = req.userId;

  try {
    const { rowCount } = await pool.query(
      `DELETE FROM credential_schema.credential WHERE id = $1 AND user_id = $2`,
      [credentialId, userId]
    );

    if (rowCount === 0) {
      return res
        .status(404)
        .json({ message: "credential not found or not owned by you." });
    }

    res.status(200).json({ message: "credential deleted successfully." });
  } catch (error) {
    console.error("server error", error);
    res.status(500).json({ message: "server error", error });
  }
};
