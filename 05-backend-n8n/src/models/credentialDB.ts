import "dotenv";
import { pool } from "../config/dbConfig.js";

export const initCredentialDB = async () => {
  try {
    await pool.query(`CREATE SCHEMA IF NOT EXISTS credential_schema`);
    await pool.query(`CREATE TABLE IF NOT EXISTS credential_schema.credential (
            id BIGSERIAL PRIMARY KEY NOT NULL,
            user_id BIGINT NOT NULL REFERENCES user_schema.users(id) ON DELETE CASCADE,
            title TEXT NOT NULL,
            platform TEXT NOT NULL,
            data JSONB DEFAULT '{}'::jsonb,
            created_at TIMESTAMPTZ DEFAULT NOW(),
            UNIQUE(user_id, title)
        );`);
  } catch (error) {
    console.error("error creating credential table", error);
  }
};
