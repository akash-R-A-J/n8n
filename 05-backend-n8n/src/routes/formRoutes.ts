import { Router } from "express";
import { getFormController } from "../controller/getFormController.js";
import { saveFormController } from "../controller/saveFormController.js";

export const formRouter = Router();

// link: /form/userId/title/nodeId
formRouter.get("/:userId/:title/:nodeId", getFormController);
formRouter.post("/submit", saveFormController); // verify user submitting form at on the frontend
