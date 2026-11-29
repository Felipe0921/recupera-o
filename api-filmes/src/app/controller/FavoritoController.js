const FavoritosCRUD = require('../model/FavoritosCRUD');

class FavoritosController {
    constructor(db) {
        this._favoritosCRUD = new FavoritosCRUD(db);
    }

    gerarListagemDeFavoritos = async (req, res) => {
        try {
            const resultado = await this._favoritosCRUD.gerarListagemDeFavoritos();
            res.json(resultado);
        } catch (erro) {
            res.status(500).json({ erro: erro });
        }
    }

    inserirFavorito = async (req, res) => {
        try {
            await this._favoritosCRUD.inserirFavorito(req.body.id_filme);
            res.status(201).json({ mensagem: "Favorito adicionado com sucesso" });
        } catch (erro) {
            res.status(500).json({ erro: erro });
        }
    }

    excluirFavorito = async (req, res) => {
        try {
            await this._favoritosCRUD.excluirFavorito(req.params.id_filme);
            res.json({ mensagem: "Favorito excluído com sucesso" });
        } catch (erro) {
            res.status(500).json({ erro: erro });
        }
    }
}

module.exports = FavoritosController;