import express from 'express';
import { sessionMiddleware } from './middlewares/session-middleware.js';
import { requestLog } from './middlewares/log-middleware.js';
import routes from './routes/index.js';

const app = express();

app.use(sessionMiddleware);

app.use(express.json());
app.use(express.urlencoded({ extended: false}));

app.set("view engine", "ejs");
app.set("views", "./src/views");

app.use(express.static("public"));

app.use(requestLog);

app.use(routes);

app.get('/', (req, res) => {
    res.redirect('/login');
})

// qualquer outra requisicao
app.use((req, res) => {
    res.redirect("/home");
})

app.listen(3000, () => {
    console.log("ESCUTANDO NA PORTA 3000");
});