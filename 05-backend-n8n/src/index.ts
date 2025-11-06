import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import { workflowRouter } from "./routes/workflowRoutes.js";
import { credentialRouter } from "./routes/creadentialRoute.js";
import { signupController } from "./controller/signupController.js";
import { signinController } from "./controller/signinController.js";
import { initUserDB } from "./models/userDB.js";
import { initWorkflowDB } from "./models/workflowDB.js";
import { initCredentialDB } from "./models/credentialDB.js";
import { auth } from "./auth/auth.js";
import { formRouter } from "./routes/formRoutes.js";

const app = express();
app.use(express.json());
app.use(cors()); // TODO: add origin here

// basic email, password for now [use magic link for this]
app.post("/api/v1/signup", signupController);
app.post("/api/v1/signin", signinController); // send userId along with token for form link

// TODO: add auth here
app.use("/api/v1/workflow", auth, workflowRouter);
app.use("/api/v1/credential", auth, credentialRouter);
app.use("/api/v1/form", formRouter);

// TODO: add webhook endpoint here

app.listen(5000, async () => {
  try {
    await initUserDB();
    await initWorkflowDB();
    await initCredentialDB();
  } catch (error) {
    console.error("error creating tables", error);
  }
  console.log("server is running on PORT 5000");
});
