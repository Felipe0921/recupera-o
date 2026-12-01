import {Link} from "react-router-dom"

export default function Navbar ()
{
    return (
        <nav>
            <Link to="/">  Inicio<br></br> </Link>
            <Link to="/catalogo">  Catalogo<br></br>  </Link>
            <Link to="/favoritos">  Favoritos<br></br>  </Link>
            <Link to="/sobre">  Sobre mim  </Link>
        </nav>
    )
}
