import type { Request, Response } from "express";
import { pool } from "../config/dbConfig.js";

export const updateWorkflowIdController = async (
  req: Request,
  res: Response
) => {
  const id = req.params.id;
  const { nodes, connections } = req.body;
  const userId = req.userId;

  try {
    const { rows: workflows } = await pool.query(
      `UPDATE workflow_schema.workflow (nodes, connections) 
     VALUES ($1, $2) WHERE id = $3 AND user_id = $4 RETURNING *;`,
      [nodes, connections, id, userId]
    );

    if (workflows.length === 0) {
      return res
        .status(404)
        .json({ message: `workflow not found with this id: ${id}` });
    }

    res.status(200).json({
      workflow: workflows[0],
      message: `workflow with this id: ${id} updated successfully.`,
    });
  } catch (error) {
    console.error("server error", error);
    res.status(500).json({ message: "server error", error });
  }
};
