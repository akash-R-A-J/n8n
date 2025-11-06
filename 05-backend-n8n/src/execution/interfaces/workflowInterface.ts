export interface WorkflowType{
    id: string;
    user_id: string;
    title: string;
    active?: boolean;
    enabled?: boolean;
    nodes: JSON;
    connections?: JSON;
    created_at: string;
}

// await pool.query(`CREATE TABLE IF NOT EXISTS workflow_schema.workflow (
//           id BIGSERIAL PRIMARY KEY NOT NULL,
//           user_id BIGINT NOT NULL REFERENCES user_schema.users(id) ON DELETE CASCADE,
//           title TEXT NOT NULL,
//           active BOOLEAN, 
//           enabled BOOLEAN DEFAULT false,
//           nodes JSONB,
//           connections JSONB,
//           created_at TIMESTAMPTZ DEFAULT NOW()
//         );`);