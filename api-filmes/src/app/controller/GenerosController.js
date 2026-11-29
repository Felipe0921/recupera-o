const GeneroCRUD = require('../model/GeneroCRUD');

class GeneroController {
    constructor(db) {
        this._generoCRUD = new GeneroCRUD(db);
    }

    gerarListagemDeGeneros = async (req, res) => {
        try {
            const resultado = await this._generoCRUD.gerarListagemDeGeneros();
            res.json(resultado);
        } catch (erro) {
            res.status(500).json({ erro: erro });
        }
    }

    inserirGenero = async (req, res) => {
        try {
            await this._generoCRUD.inserirGenero(req.body);
            res.status(201).json({ mensagem: "Gênero inserido com sucesso" });
        } catch (erro) {
            res.status(500).json({ erro: erro });
        }
    }

    atualizaGenero = async (req, res) => {
        try {
            await this._generoCRUD.atualizaGenero(req.params.id_genero, req.body);
            res.json({ mensagem: "Gênero atualizado com sucesso" });
        } catch (erro) {
            res.status(500).json({ erro: erro });
        }
    }

    excluirGenero = async (req, res) => {
        try {
            await this._generoCRUD.excluirGenero(req.params.id_genero);
            res.json({ mensagem: "Gênero excluído com sucesso" });
        } catch (erro) {
            res.status(500).json({ erro: erro });
        }
    }
}

module.exports = GeneroController;