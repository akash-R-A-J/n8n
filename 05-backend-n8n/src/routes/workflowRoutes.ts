import { Router } from "express";
import { workflowController } from "../controller/workflowController.js";
import { getWorkflowsController } from "../controller/getWorkflowController.js";
import { getWorkflowIdController } from "../controller/getWorkflowIdController.js";
import { updateWorkflowIdController } from "../controller/updateWorkflowIdController.js";

export const workflowRouter = Router();

workflowRouter.post("/", workflowController); // to add a workflow
workflowRouter.get("/", getWorkflowsController); // returns all the workflow of this user
workflowRouter.get("/:id", getWorkflowIdController); // will return the workflow with the given id
workflowRouter.put("/:id", updateWorkflowIdController); // will update the workflow with the given id
