
import { Pool } from "pg";
import "dotenv";

export const pool = new Pool({
  // use your original db url in production, this is for example
  // database://username:password@localhost:PORT/db_name
  connectionString: "postgresql://postgres:password@localhost:5433/n8n_db",
});
