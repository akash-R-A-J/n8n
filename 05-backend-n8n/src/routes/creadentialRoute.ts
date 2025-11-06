import { Router } from "express";
import { addCredentialController } from "../controller/addCredentialController.js";
import { deleteCredentialController } from "../controller/deleteCredentialController.js";
import { getCredentialController } from "../controller/getCredentialContoller.js";

export const credentialRouter = Router();

// TODO: add type in the credential model, so that we can display the respective type of credentials while adding a respective node
// or we can do this using the platform field
credentialRouter.post("/", addCredentialController); // can be used to add as well as update credentials
credentialRouter.delete("/", deleteCredentialController);
credentialRouter.get("/", getCredentialController);
