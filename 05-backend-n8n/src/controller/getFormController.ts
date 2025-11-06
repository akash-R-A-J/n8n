import type { Request, Response } from "express";
import { pool } from "../config/dbConfig.js";

export const getFormController = async (req: Request, res: Response) => {
  const { userId, title, nodeId } = req.params;

  try {
    // get the workflow
    const { rows } = await pool.query(
      `SELECT * FROM workflow_schema.workflow WHERE user_id = $1 AND title = $2;`,
      [userId, title]
    );

    const nodes = rows[0].nodes; // array of nodes
    const node = nodes.find((node: any) => node.id === nodeId);
    const fieldData = node.data.fieldData;

    if (!node?.data?.fieldData) {
      return res
        .status(400)
        .json({ message: "fieldData not found for this node" });
    }

    res.status(200).json({ data: fieldData }); // fieldData: [{name: "", type: ""}, {...}]
  } catch (error) {
    console.error("error getting node or fieldData", error);
    res.status(500).json({ message: "server error", error });
  }
};
