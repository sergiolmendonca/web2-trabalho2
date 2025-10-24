import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
  log: ["query", "info", "warn", "error"],
});

export async function lista(userId, page, qtd, orderBy) {
  const start = (page - 1) * qtd;

  const result = await prisma.post.findMany({
    select: {
      id: true,
      url: true,
      description: true,
      title: true,
      author: true,
      likes: {
        where: { user_id: parseInt(userId) },
        select: { id: true }
      },
      _count: {
        select: { likes: true },
      }
    },
    skip: start,
    take: qtd,
    orderBy: orderBy,
  });

  return result;
}

export async function insere(post) {
    await prisma.post.create({
      data: post
    });
}

export async function curtir(userId, postId) {
  await prisma.likes.create({
      data: {
        user_id: parseInt(userId),
        post_id: parseInt(postId)
      }
  });
}

export async function descurtir(userId, postId) {
  const like = await prisma.likes.findFirst({
    where: {
      user_id: parseInt(userId),
      post_id: parseInt(postId)
    }
  });

  await prisma.likes.delete({
    where: {
      id: like.id
    }
  })
}

