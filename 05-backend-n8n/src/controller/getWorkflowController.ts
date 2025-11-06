import type { Request, Response } from "express";
import { pool } from "../config/dbConfig.js";

export const getWorkflowsController = async (req: Request, res: Response) => {
  const userId = req.userId;

  try {
    const { rows: workflows } = await pool.query(
      `SELECT * FROM workflow_schema.workflow WHERE user_id = $1;`,
      [userId]
    );

    res
      .status(200)
      .json({ workflows, message: `you have ${workflows.length} workflows.` });
  } catch (error) {
    console.error("server error", error);
    res.status(500).json({ message: "server error", error });
  }
};
