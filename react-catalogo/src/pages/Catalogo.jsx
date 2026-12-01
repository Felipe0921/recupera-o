import {useState, useEffect} from "react"
import CardFilmes from "../components/CardFilmes";

export default function Catalogo ()
{
    const [filmes, setFilmes] = useState([])
    const [titulo, setTitulo] = useState("");
    const [genero, setGenero] = useState("todos");
    const [ano, setAno] = useState("");

    function favoritarFilme(filme) {
        const favoritosSalvos = JSON.parse(localStorage.getItem("favoritos")) || [];

        const jaExiste = favoritosSalvos.some(
            favorito => favorito.id_filme === filme.id_filme
        );

        if (!jaExiste) {
            favoritosSalvos.push(filme);

            localStorage.setItem("favoritos", JSON.stringify(favoritosSalvos));
        }
    }

    useEffect(() => {

    let url = "http://localhost:3001/filmes?";

    url += "titulo=" + titulo;
    url += "&genero=" + genero;
    url += "&ano=" + ano;

    fetch(url)
        .then(resposta => resposta.json())
        .then(dados => setFilmes(dados.recordset))
        .catch(erro => console.log("Erro:", erro));

    }, [titulo, genero, ano]);


    return (        
        <main>
            <h1>
                 Catalogo de filmes
            </h1>

            <input type="text" placeholder="Qual o filme de hoje..." value={titulo} onChange={(e) => setTitulo(e.target.value)} />

            <select value={genero}onChange={(e) => setGenero(e.target.value)}>
                <option value="/">Todos</option>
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
                    />
                    ))}
                </div>
            </section>
        </main>
    )
}
