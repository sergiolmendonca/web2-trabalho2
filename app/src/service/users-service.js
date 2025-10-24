import { name } from "ejs";
import * as repository from "../repository/user-repository.js"
import { createHash } from "crypto"

export function criar(user) {
    const validacao = validaFormulario(user);
    if (!validacao.valid) return { success: false, message: validacao.message };

    user.password = ('' + hashPassword(user.password));
    repository.insert(user);

    return  { success: true, message: "Usuário cadastrado com sucesso!" };
}

export async function editar(user) {
    let user_to_modify = await repository.buscarPorId(user.id);

    if (!user_to_modify) return { success: false, message: "Usuário não encontrado!" };

    user_to_modify.name = user.name;
    user_to_modify.email = user.email;
    user_to_modify.password = user.password ? ('' + hashPassword(user.password)) : user_to_modify.password;
    
    repository.editar({
        id: parseInt(user.id),
        name: user.name,
        email: user.email,
        username: user.username,
        password: user.password ? ('' + hashPassword(user.password)) : user_to_modify.password
    });

    return { success: true, message: "Usuário alterado com sucesso!" };
}

export async function busca(id) {
    return await repository.buscarPorId(id);
}

export async function buscaUsuarioPorUsernamePassword(username, password) {
    const senhaCriptografada = '' + hashPassword(password);
    return await repository.buscaUsuarioPorUsernamePassword(
      username,
      senhaCriptografada
    );
}

function validaFormulario(user) {
    for (const chave in user) 
        if(!user[chave]) return { valid: false, message: `O campo ${chave} deve ser preenchido!` };

    return { valid: true };
}

function hashPassword(senha) {
    return createHash("sha256").update(senha).digest("hex");
}