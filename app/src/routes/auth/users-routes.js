import { Router } from "express"
import * as usuarioControler from "../../controller/users-controller.js";

const usersRouter = Router();

const respostaPadrao = (req, res) => { res.send("FUNCIONA") };

// GET
usersRouter.get('/meus-dados', usuarioControler.meusDados);

// POST
usersRouter.post("/meus-dados", usuarioControler.editarUsuario);

export  { usersRouter }