const express = require('express');

const FilmeController = require('../controller/FilmeController');
const FavoritosController = require('../controller/FavoritoController');
const GeneroController = require('../controller/GenerosController');

module.exports = (db) => {

    const router = express.Router();

    const filmeController = new FilmeController(db);
    const favoritosController = new FavoritosController(db);
    const generoController = new GeneroController(db);

    // FILMES
    router.get('/filmes', filmeController.gerarListagemDeFilmes);
    router.post('/filmes', filmeController.inserirFilme);
    router.put('/filmes/:id_filme', filmeController.atualizaFilme);
    router.delete('/filmes/:id_filme', filmeController.excluirFilme);

    // FAVORITOS
    router.get('/favoritos', favoritosController.gerarListagemDeFavoritos);
    router.post('/favoritos', favoritosController.inserirFavorito);
    router.delete('/favoritos/:id_filme', favoritosController.excluirFavorito);

    // GENEROS
    router.get('/generos', generoController.gerarListagemDeGeneros);
    router.post('/generos', generoController.inserirGenero);
    router.put('/generos/:id_genero', generoController.atualizaGenero);
    router.delete('/generos/:id_genero', generoController.excluirGenero);

    return router;
};