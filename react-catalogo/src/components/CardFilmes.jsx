export default function CardFilme ({
    filme, poster, titulo, ano, genero, sinopse,
    onFavoritar, ehFavorito
})
{
    return (

        <div>                        
            <img src={poster} alt={titulo}></img>
            <h2>{titulo}</h2>
            <p>{ano}</p>
            <p>{genero}</p>
            <p>{sinopse}</p>

            <button onClick={() => onFavoritar(filme)}>
                {ehFavorito ? "Desfavoritar" : "Favoritar"}
            </button>
        </div>
    )
}