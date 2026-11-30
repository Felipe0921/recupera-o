class GeneroCRUD {
    constructor(db) {
        this._db = db
    }

    gerarListagemDeGeneros()
    {
        return new Promise((resolve, reject) => {
            var sql = "SELECT * FROM dbo.GENEROS ORDER BY nome";

            this._db.query(sql, function(erro, recordset) {
                if (erro) {
                    console.log("erro = " + erro);
                    return reject("Falha ao listar gêneros");
                }

                console.log("Listagem de gêneros feita com sucesso");
                resolve(recordset);
            });
        });
    }

    inserirGenero(genero)
    {
        return new Promise((resolve, reject) => {
            var sql = "INSERT INTO dbo.GENEROS (nome) VALUES ('" + genero.nome + "')";

            this._db.query(sql, function(erro, recordset) {
                if (erro) {
                    console.log("erro = " + erro);
                    return reject("Falha ao inserir gênero");
                }

                console.log("Gênero inserido com sucesso");
                resolve(recordset);
            });
        });
    }

    atualizaGenero(id_genero, genero)
    {
        return new Promise((resolve, reject) => {
            var sql = "UPDATE dbo.GENEROS SET ";
            sql += "nome = '" + genero.nome + "' ";
            sql += "WHERE id_genero = " + id_genero;

            this._db.query(sql, function(erro) {
                if (erro) {
                    console.log(erro);
                    return reject("Erro ao atualizar gênero");
                }

                console.log("Gênero atualizado com sucesso");
                resolve();
            });
        });
    }

    excluirGenero(id_genero)
    {
        return new Promise((resolve, reject) => {
            var sql = "DELETE FROM dbo.GENEROS WHERE id_genero = " + id_genero;

            this._db.query(sql, function(erro) {
                if (erro) {
                    console.log("erro = " + erro);
                    return reject("Falha ao excluir gênero " + id_genero);
                }

                console.log("Gênero excluído com sucesso " + id_genero);
                resolve();
            });
        });
    }
}

module.exports = GeneroCRUD