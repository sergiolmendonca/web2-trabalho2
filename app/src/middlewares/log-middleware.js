
const requestLog = (req, res, next) => {
  
    try {
        if (req.method === "POST") {
          const copiaBody = { ...req.body };

          if (copiaBody && copiaBody.password) copiaBody.password = "*******";

          console.log({
            request_type: req.method,
            request_url: req.originalUrl,
            ip: req.socket.remoteAddress,
            status_code: res.statusCode,
            payload: copiaBody,
          });
        } else {
          console.log({
            request_type: req.method,
            request_url: req.originalUrl,
            ip: req.socket.remoteAddress,
            status_code: res.statusCode,
          });
        }
    } catch (erro) {
        console.log("Erro ao criar log da requisição: ", erro);
    }

    next();
};

export { requestLog };