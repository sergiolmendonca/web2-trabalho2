import * as usuarioService from "../service/users-service.js"

export async function meusDados(req, res) {
    const id = req.session.user.id;

    const user = await usuarioService.busca(id);
    res.render("auth/meus-dados", { user });
}

export function criarUsuario(req, res) {
    const user = req.body;
    return res.render("users-create", usuarioService.criar());
}

export function editarUsuario(req, res) {
    const user = req.body;
    return res.render("auth/home", usuarioService.editar(user));
}

export function excluirUsuario(req, res) {
    const id = req.params.id;

    usuarioService.excluir(id);
    mostraListaUsuarios(req, res);
}



