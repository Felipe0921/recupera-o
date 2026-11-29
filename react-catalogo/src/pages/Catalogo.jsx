import CardFilme from "./components/CardFilme";

export default function Catalogo ()
{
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
                    /*mais tarde*/
                </div>
            </section>
        </main>
    )
}
