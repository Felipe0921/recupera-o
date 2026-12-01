class FilmeCRUD {
    constructor(db) {
        this._db = db;
    }

    gerarListagemDeFilmes()
    {
        return new Promise((resolve, reject) => {
            var sql = "SELECT ";
            sql += "f.id_filme, ";
            sql += "f.titulo, ";
            sql += "f.ano, ";
            sql += "f.id_genero, ";
            sql += "g.nome AS genero, ";
            sql += "f.sinopse, ";
            sql += "f.poster ";
            sql += "FROM dbo.Filmes f ";
            sql += "INNER JOIN dbo.Generos g ";
            sql += "ON f.id_genero = g.id_genero ";
            sql += "ORDER BY f.id_filme";
            
            this._db.query(sql, function(erro, recordset)
            {
                if (erro) {
                    console.log("erro = " + erro);
                    return reject("listagem de filmes falhou!");
                }
                console.log("listagem de filmes gerada com sucesso");
                resolve(recordset);
            });
        });
    }

    gerarListagemDefilmesPorID(id)
    {
        return new Promise((resolve, reject) => {
            var sql = "SELECT * FROM dbo.Filmes WHERE id_filme = " + id;
            this._db.query(sql, function(erro, recordset)
            {
                if (erro) {
                    console.log("erro = " + erro);
                    return reject("listagem de filmes por ID falhou!");
                }
                console.log("listagem de filmes por ID gerada com sucesso");
                resolve(recordset);
            });
        })
    }

    gerarListagemDeFilmesPorFiltros(filtros)
    {
        return new Promise((resolve, reject) => {

            var sql = "SELECT ";
            sql += "f.id_filme, ";
            sql += "f.titulo, ";
            sql += "f.ano, ";
            sql += "f.id_genero, ";
            sql += "g.nome AS genero, ";
            sql += "f.sinopse, ";
            sql += "f.poster ";
            sql += "FROM dbo.Filmes f ";
            sql += "INNER JOIN dbo.Generos g ";
            sql += "ON f.id_genero = g.id_genero ";
            sql += "WHERE 1 = 1 ";

            if (filtros.genero && filtros.genero !== "todos") {
                sql += "AND f.id_genero = " + filtros.genero;
            }

            if (filtros.ano) {
                sql += " AND f.ano = " + filtros.ano;
            }

            if (filtros.titulo) {
                sql += " AND f.titulo LIKE '%" + filtros.titulo + "%'";
            }

            this._db.query(sql, function(erro, recordset) {
                if (erro) {
                    console.log("erro = " + erro);
                    return reject("listagem de filmes por filtros falhou");
                }

                console.log("listagem de filmes por filtros feita com sucesso");
                resolve(recordset);
            });
        });
    }

    insereFilmes(filmes)
    {
        return new Promise((resolve, reject) => {
            var sql = "INSERT INTO dbo.Filmes" 
            sql += "(titulo, ano, id_genero, sinopse, poster)";
            sql += " VALUES ('" + filmes.titulo + "',"
            sql += "'" + filmes.ano + "',";
            sql += "'" + filmes.id_genero + "',";
            sql += "'" + filmes.sinopse + "',";
            sql += "'" + filmes.poster + "')";
            console.log("Insert montado " + sql);
            this._db.query(sql, function(erro) {
                if (erro) {
                    console.log(erro);
                    return reject("Falha ao inserir filme" + erro);
                }
                resolve();
            })
        })
    }

    atualizaFilme(id_filme, filme)
    {
        return new Promise((resolve, reject) => {
            var sql = "UPDATE dbo.FILMES SET ";

            sql += "titulo ='" + filme.titulo + "',";
            sql += "ano =" + filme.ano + ",";
            sql += "id_genero =" + filme.id_genero + ",";
            sql += "sinopse ='" + filme.sinopse + "',";
            sql += "poster ='" + filme.poster + "' ";

            sql += "WHERE id_filme = " + id_filme;

            console.log("Update de filme feito");

            this._db.query(sql, function(erro) {
                if (erro) {
                    console.log(erro);
                    return reject("Erro ao atualizar o filme");
                }

                resolve();
           });
        });
    }

   excluirFilme(id_filme)
    {
        return new Promise((resolve, reject) => {
            var sql = "DELETE FROM dbo.FILMES WHERE id_filme = " + id_filme;

            this._db.query(sql, function(erro){
                if (erro) {
                    console.log("erro = " + erro);
                    return reject("Falha ao excluir filme " + id_filme);
                }

                console.log("Sucesso ao excluir filme " + id_filme);
                resolve();
            });
        });
    }
}

module.exports = FilmeCRUD;