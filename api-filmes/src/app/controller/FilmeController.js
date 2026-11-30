const FilmeCRUD = require('../model/Filmes');

class FilmeController {
    constructor(db) {
        this._filmeCRUD = new FilmeCRUD(db);
    }

    gerarListagemDeFilmes = async (req, res) => {
        try {
            const filtros = req.query;
            const resultado = await this._filmeCRUD.gerarListagemDeFilmesPorFiltros(filtros);

            res.json(resultado);
        } catch (erro) {
            res.status(500).json({ erro: erro.message });
        }
    }

    inserirFilme = async (req, res) => {
        try {
            await this._filmeCRUD.insereFilmes(req.body);
            res.status(201).json({ mensagem: "Filme inserido com sucesso" });
        } catch (erro) {
            res.status(500).json({ erro: erro.message });
        }
    }

    atualizaFilme = async (req, res) => {
        try {
            await this._filmeCRUD.atualizaFilme(req.params.id_filme, req.body);
            res.json({ mensagem: "Filme atualizado com sucesso" });
        } catch (erro) {
            res.status(500).json({ erro: erro.message });
        }
    }

    excluirFilme = async (req, res) => {
        try {
            await this._filmeCRUD.excluirFilme(req.params.id_filme);
            res.json({ mensagem: "Filme excluído com sucesso" });
        } catch (erro) {
            res.status(500).json({ erro: erro.message });
        }
    }
}

module.exports = FilmeController;