import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
  log: ["query", "info", "warn", "error"],
});

export async function buscarPorId(id) {
  return await prisma.user.findUnique({
    where: { id: parseInt(id) },
  });
}

export async function buscaUsuarioPorUsernamePassword(username, password) {
    const user = await prisma.user.findFirst({
      where: {
        username: username,
        password: password
      },
    });
    return user;
}

export async function insert(user) {
  await prisma.user.create({
      data: user
    });
}

export async function editar(user) {
  await prisma.user.update({
    where: {
      id: user.id,
    },
    data: user,
  })
}
