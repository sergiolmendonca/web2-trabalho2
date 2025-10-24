import formidable from "formidable";
import * as publishService from '../service/publish-service.js';


export async function lista(req, res) {
  const page = parseInt(req.query.page) || 1;
  const orderBy = req.query.orderBy || 'recente';
  const userId = req.session.user.id;

  const posts = await publishService.lista(page, orderBy, userId);

  res.render('auth/partials/post', { posts } );
}

export function novaPublicacao(req, res) {
  res.render("auth/publish");
}

export function salvarPublicacao(req, res) {
  const form = formidable({
    uploadDir: "public/uploads",
    createDirsFromUploads: true,
    keepExtensions: true,
  });

  form.parse(req, (err, fields, files) => {
    if (err) {
      next(err);
      return;
    }
    
    const post = {
        user_id: req.session.user.id,
        url: files.imagem[0].newFilename,
        title: fields.title[0],
        description: fields.description[0]
    };

    publishService.insere(post);

    res.redirect('/publish');
  });
}

export function curtirPublicacao(req, res) {
  const post = req.body;
  
  publishService.curtirPublicacao({
    userId: req.session.user.id,
    postId: post.id,
    like: post.like
  });
}
