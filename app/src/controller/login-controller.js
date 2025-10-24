import * as userService from '../service/users-service.js';
import * as loginService from "../service/login-service.js";

export async function login(req, res) {
  const user = await loginService.autenticar(req.body.username, req.body.password);

  if (user) 
    inicializaSessao(req, res, user);
  else
    encerraSessao(req, res);
}

export function home(req, res) {
  res.render("noauth/login");
}

export function cadastro(req, res) {
  res.render("noauth/cadastro");
}

export function criarUsuario(req, res) {
  userService.criar(req.body);
  res.redirect("/login");
}

function inicializaSessao(req, res, user) {
  req.session.auth = true;
  req.session.user = {
    id: user.id,
    username: user.username,
  };

  res.redirect("/home/");
}

export function encerraSessao(req, res) {
  req.session.destroy((err) => {
    if (err) {
      console.error("Erro destruindo sessão:", err);
      return res.status(500).send("Erro ao encerrar sessão");
    }

    res.redirect("/login"); 
  });
}