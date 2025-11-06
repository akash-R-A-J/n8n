import { pool } from "../config/dbConfig.js";

export const initWorkflowDB = async () => {
  try {
    await pool.query(`CREATE SCHEMA IF NOT EXISTS workflow_schema`);

    // try adding index on user id for better performance
    await pool.query(`CREATE TABLE IF NOT EXISTS workflow_schema.workflow (
          id BIGSERIAL PRIMARY KEY NOT NULL,
          user_id BIGINT NOT NULL REFERENCES user_schema.users(id) ON DELETE CASCADE,
          title TEXT NOT NULL,
          active BOOLEAN, 
          enabled BOOLEAN DEFAULT false,
          nodes JSONB,
          connections JSONB,
          created_at TIMESTAMPTZ DEFAULT NOW()
        );`);
  } catch (error) {
    console.error("error creating workflow table", error);
  }
};
