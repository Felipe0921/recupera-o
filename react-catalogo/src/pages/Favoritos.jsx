import { useState } from "react";
import CardFilmes from "../components/CardFilmes";

export default function Favoritos() {

    const [favoritos, setFavoritos] = useState(
        () => JSON.parse(localStorage.getItem("favoritos")) || []
    );

    function removerFavorito(filme) {

        const novosFavoritos = favoritos.filter(
            favorito => favorito.id_filme !== filme.id_filme
        );

        setFavoritos(novosFavoritos);

        localStorage.setItem("favoritos", JSON.stringify(novosFavoritos));
    }

    return (
        <main>
            <h1>Meus Filmes Favoritos</h1>

            <section>
                <h2>Filmes salvos</h2>

                {favoritos.length === 0 ? (
                    <p>Você ainda não possui filmes favoritos.</p>
                ) : (
                    <div>
                        {favoritos.map(filme => (
                            <CardFilmes
                                key={filme.id_filme}
                                filme={filme}
                                poster={filme.poster}
                                titulo={filme.titulo}
                                ano={filme.ano}
                                genero={filme.genero}
                                sinopse={filme.sinopse}
                                onFavoritar={removerFavorito}
                                ehFavorito={true}
                            />
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}