class FavoritoCRUD 
{
    constructor(db) {
        this._db = db;
    }

    gerarListagemDeFavoritos()
    {
        return new Promise((resolve, reject) => {
            var sql = "SELECT F.id_favorito, FIL.* ";
            sql += "FROM dbo.FAVORITOS F ";
            sql += "INNER JOIN dbo.FILMES FIL ";
            sql += "ON F.id_filme = FIL.id_filme";

            this._db.query(sql, function(erro, recordset) {
                if (erro) {
                    console.log("erro = " + erro);
                    return reject("Falha ao listar favoritos");
                }

                console.log("Listagem de favoritos feita com sucesso");
                resolve(recordset);
            });
        });
    }

    inserirFavorito(id_filme)
    {
        return new Promise((resolve, reject) => {
            var sql = "INSERT INTO dbo.FAVORITOS (id_filme) VALUES (" + id_filme + ")";

            this._db.query(sql, function(erro, recordset) {
                if (erro) {
                    console.log("erro = " + erro);
                    return reject("Falha ao adicionar favorito " + id_filme);
                }

                console.log("Favorito adicionado com sucesso");
                resolve(recordset);
            });
        });
    }

    excluirFavorito(id_filme)
    {
        return new Promise((resolve, reject) => {
            var sql = "DELETE FROM dbo.FAVORITOS WHERE id_filme = " + id_filme;

            this._db.query(sql, function(erro) {
                if (erro) {
                    console.log("erro = " + erro);
                    return reject("Falha ao excluir favorito " + id_filme);
                }

                console.log("Favorito excluído com sucesso " + id_filme);
                resolve();
            });
        });
    }
}

module.exports = FavoritoCRUD;

