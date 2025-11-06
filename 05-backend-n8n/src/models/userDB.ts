import { pool } from "../config/dbConfig.js";

export const initUserDB = async () => {
  try {
    await pool.query(`CREATE SCHEMA IF NOT EXISTS user_schema`);

    await pool.query(`CREATE TABLE IF NOT EXISTS user_schema.users (
        id BIGSERIAL PRIMARY KEY NOT NULL,
        username TEXT NOT NULL,
        email TEXT NOT NULL,
        password TEXT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
    );`);
  } catch (error) {
    console.error("error creating user table", error);
  }
};
