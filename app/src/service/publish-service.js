import * as publishRepository from '../repository/publish-repository.js';

const _limitPerPage = 10;

export function curtirPublicacao(userPostLikes) {
    if (userPostLikes.like)
        publishRepository.curtir(userPostLikes.userId, userPostLikes.postId);
    else
        publishRepository.descurtir(userPostLikes.userId, userPostLikes.postId);
}

export async function lista(page, orderBy, userId) {
    const posts = await publishRepository.lista(userId, page, _limitPerPage, ordenacao(orderBy));

    return posts;
}

export function insere(post) {
    publishRepository.insere(post);
}

function ordenacao(orderBy) {
  switch (orderBy) {
    case "recente":
      return { createdAt: "desc" };
    case "antigo":
      return { createdAt: "asc" };
    case "curtidas":
      return { likes: { _count: "desc" } };
    default:
      return { createdAt: "desc" };
  }
}