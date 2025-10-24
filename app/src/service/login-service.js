import * as userService from '../service/users-service.js';
import session from 'express-session';

export function autenticar(username, password) {
    return userService.buscaUsuarioPorUsernamePassword(username, password);
}