import type { Request, Response } from "express";
import { pool } from "../config/dbConfig.js";
import { executeWorkflow } from "../execution/executeWorkflow.js";

export const saveFormController = async (req: Request, res: Response) => {
  // pass data from here to other services, and execute the workflow
  // userId, node_id, workflow_id or title, data
  try {
    const { userId, nodeId, title, data } = req.body;
    
    // TODO: create a table to store user submitted data, workflow execution status, and node execution status
    // considering title as unique for this user
    const { rows } = await pool.query(
      `SELECT * FROM workflow_schema.workflow WHERE user_id = $1 AND title = $2;`,
      [userId, title]
    );

    const workflow = rows[0];
    await executeWorkflow({ workflow, nodeId, data });

    res.status(200).json({ message: "form submitted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "server error" });
  }
};
