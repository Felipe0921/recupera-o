import {useState, useEffect} from "react"
import CardFilmes from "../components/CardFilmes";

export default function Catalogo ()
{
    const [filmes, setFilmes] = useState([])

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
    fetch("http://localhost:3001/filmes")
        .then(resposta => resposta.json())
        .then(dados => setFilmes(dados.recordset))
        .catch(erro => console.log("Erro:", erro));
    }, []);


    return (        
        <main>
            <h1>
                 Catalogo de filmes
            </h1>

            <input type="text" placeholder="qual o filme de hoje..."/>

            <select>
                <option value="todos">Todos</option>
                <option value="comedia">Comédia</option>
                <option value="terror">Terror</option>
                <option value="suspence">Suspence</option>
                <option value="aventura">Aventura</option>
                <option value="animacao">Animação</option>
                <option value="ficcao cientifica">Ficção Científica</option>
                <option value="acao">Ação</option>
                <option value="drama">Drama</option>
            </select>

            <input type="number" placeholder="qual o ano..."/>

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
