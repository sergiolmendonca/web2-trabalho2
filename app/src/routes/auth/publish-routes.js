import { Router } from "express";
import * as publishController from "../../controller/publish-controller.js";

const publishRouter = Router();

// GET
publishRouter.get("/lista", publishController.lista);
publishRouter.get("/", publishController.novaPublicacao);

// POST
publishRouter.post("/curtir", publishController.curtirPublicacao);
publishRouter.post("/", publishController.salvarPublicacao);

export { publishRouter };