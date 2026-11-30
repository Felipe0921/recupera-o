const app = require('./src/config/express')

const db = require ('./src/config/database')

const router = require ('./src/app/routers/FilmesRouter')

app.use('/', router(db))

const porta = 3001;

app.listen(porta, () => {
    console.log(`Servidor rodando na porta ${porta}`);
});