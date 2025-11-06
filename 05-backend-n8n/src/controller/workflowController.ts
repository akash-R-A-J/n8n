import type { Request, Response } from "express";
import { pool } from "../config/dbConfig.js";

// only executes when creating a new workflow
export const workflowController = async (req: Request, res: Response) => {
  // TODO: add input validations if possible
  const { title, nodes, connections } = req.body;
  const userId = req.userId;

  // must be a valid JSON
  const parsedNodes = JSON.parse(JSON.stringify(nodes));
  const parsedConnections = JSON.parse(JSON.stringify(connections));

  try {
    // check if this workflow already exist or not based on the userId and title?
    console.log("checking if this workflow exist in the database or not?");
    const { rows } = await pool.query(
      `SELECT * FROM workflow_schema.workflow WHERE user_id = $1 AND title = $2;`,
      [userId, title]
    );

    // workflow exists
    if (rows.length !== 0) {
      // update the workflow
      console.log("updating the database");
      const { rows } = await pool.query(
        `UPDATE workflow_schema.workflow SET nodes = $1, connections = $2 WHERE user_id = $3 AND title = $4 RETURNING *;`,
        [JSON.stringify(nodes), JSON.stringify(connections), userId, title]
      );

      return res.status(200).json({
        message: "workflow updated successfully",
        workflowId: rows[0].id,
      });
    }

    const values = [
      userId,
      title,
      true,
      JSON.stringify(parsedNodes),
      JSON.stringify(parsedConnections),
    ];

    const { rows: insertedWorkflow } = await pool.query(
      `INSERT INTO workflow_schema.workflow 
        (user_id, title, active, nodes, connections)
        VALUES ($1, $2, $3, $4, $5) RETURNING *;`,
      values
    );

    if (insertedWorkflow.length === 0) {
      console.log("row not created", insertedWorkflow);
      return res.status(400).json({ message: "error creating workflow." });
    }

    res.status(201).json({
      message: "workflow created successfully.",
      workflowId: insertedWorkflow[0].id,
    });
  } catch (error) {
    console.error("server error", error);
    res.status(500).json({ message: "server error", error });
  }
};
