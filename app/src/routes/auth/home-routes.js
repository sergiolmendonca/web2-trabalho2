import { Router } from "express"
import * as homeController from "../../controller/home-controller.js";

const homeRouter = Router();

homeRouter.get("/", homeController.home);

export { homeRouter };