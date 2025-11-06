import type { Request, Response } from "express";
import { pool } from "../config/dbConfig.js";

export const getWorkflowIdController = async (req: Request, res: Response) => {
  const workflowId = req.params.id;
  const userId = req.body;

  try {
    const { rows: workflows } = await pool.query(
      `SELECT * FROM workflow_schema.workflow WHERE id = $1 AND user_id = $2;`, // we can add limit here to make it a little bit more efficient
      [workflowId, userId]
    );

    if (workflows.length === 0) {
      return res.status(404).json({ message: "workflow doesn't exist." });
    }

    res.status(200).json({ workflow: workflows[0] });
  } catch (error) {
    console.error("server error", error);
    res.status(500).json({ message: "server error", error });
  }
};
