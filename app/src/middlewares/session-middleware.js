import session from "express-session";


const sessionMiddleware = session({
    secret: "keyboard cat",
    resave: false,
    saveUninitialized: true,
    // cookie: { secure: true }
  });

const isAuth = (req, res, next) => {
  if (!req.session.auth) {
    return res.redirect("/login");
  }
  next();
};

export { sessionMiddleware, isAuth };