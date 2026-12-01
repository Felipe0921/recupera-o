import {useState, useEffect} from "react"
import CardFilmes from "../components/CardFilmes";

export default function Catalogo ()
{
    const [filmes, setFilmes] = useState([])
    const [titulo, setTitulo] = useState("");
    const [genero, setGenero] = useState("todos");
    const [ano, setAno] = useState("");
    const [favoritos, setFavoritos] = useState(
    () => JSON.parse(localStorage.getItem("favoritos")) || []
);

    function favoritarFilme(filme) {

        const jaExiste = favoritos.some(
            favorito => favorito.id_filme === filme.id_filme
        );

        let novosFavoritos;

        if (jaExiste) {
            novosFavoritos = favoritos.filter(
                favorito => favorito.id_filme !== filme.id_filme
            );
        } else {
            novosFavoritos = [...favoritos, filme];
        }

        setFavoritos(novosFavoritos);

        localStorage.setItem("favoritos", JSON.stringify(novosFavoritos));
    }

    useEffect(() => {

    let url = "http://localhost:3001/filmes?";

    url += "titulo=" + encodeURIComponent(titulo);

    if (genero !== "todos") {
        url += "&genero=" + genero;
    }

    url += "&ano=" + ano;


    console.log(url)

    /*fetch(url)
        .then(resposta => resposta.json())
        .then(dados => setFilmes(dados.recordset))
        .catch(erro => console.log("Erro:", erro));

    }, [titulo, genero, ano]);
    */

    fetch(url)
    .then(resposta => {
        if (!resposta.ok) {
            throw new Error("Erro ao buscar filmes");
        }

        return resposta.json();
    })
    .then(dados => setFilmes(dados.recordset))
    .catch(erro => console.log("Erro:", erro));
    }, [titulo,genero,ano])   

    return (        
        <main>
            <h1>
                 Catalogo de filmes
            </h1>

            <input type="text" placeholder="Qual o filme de hoje..." value={titulo} onChange={(e) => setTitulo(e.target.value)} />

            <select value={genero}onChange={(e) => setGenero(e.target.value)}>
                <option value="todos">Todos</option>
                <option value="1">Ação</option>
                <option value="7">Animação</option>
                <option value="2">Aventura</option>
                <option value="3">Comédia</option>
                <option value="4">Drama</option>
                <option value="6">Ficção Científica</option>
                <option value="8">Suspense</option>
                <option value="5">Terror</option>
            </select>

            <input type="number" placeholder="Qual o ano..." value={ano} onChange={(e) => setAno(e.target.value)} />

            <section>
                <h2>Filmes disponiveis</h2>

                <div>
                    {filmes.map(filme => (
                    <CardFilmes
                    key={filme.id_filme}
                    filme={filme}
                    poster={filme.poster}
                    titulo={filme.titulo}
                    ano={filme.ano}
                    genero={filme.genero}
                    sinopse={filme.sinopse}
                    onFavoritar={favoritarFilme}
                    ehFavorito={favoritos.some(
                    favorito => favorito.id_filme === filme.id_filme
                    )}
                    />
                    ))}
                </div>
            </section>
        </main>
    )
}
