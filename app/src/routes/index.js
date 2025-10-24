import express from "express";
import { isAuth } from "../middlewares/session-middleware.js";
import { usersRouter } from "./auth/users-routes.js";
import { loginRouter } from "./noauth/login-routes.js";
import { homeRouter } from "./auth/home-routes.js";
import { publishRouter } from "./auth/publish-routes.js";

const router = express.Router();

router.use("/users", usersRouter);
router.use("/", loginRouter);
router.use("/home", isAuth, homeRouter);
router.use("/publish", isAuth, publishRouter);

export default router;
