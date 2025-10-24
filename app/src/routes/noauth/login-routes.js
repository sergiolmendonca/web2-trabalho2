import { Router } from "express";
import * as loginController from "../../controller/login-controller.js";

const loginRouter = Router();

// GET
loginRouter.get("/login", loginController.home);
loginRouter.get("/logout", loginController.encerraSessao);
loginRouter.get("/cadastro", loginController.cadastro);

// POST
loginRouter.post("/login", loginController.login);
loginRouter.post("/cadastro", loginController.criarUsuario);

export { loginRouter };