import { NavLink } from "react-router-dom"

function Cabecalho() {
    return(
        <header className="Cabecalho">
            <div className="logo-cabecalho">
                <span><img src="https://avatars.githubusercontent.com/u/263467196?v=4" alt="Angry Birds Puto" /></span>
                <strong>Minha Rotina Diária</strong>
            </div>

            <nav className="nav-cabecalho">
                <NavLink to="/" end className={({isActive}) => isActive ? 'nav-link ativo' : 'nav-link'}>Início</NavLink>
                <NavLink to='/habitos' className={({isActive}) => isActive ? 'nav-link ativo' : 'nav-link'}>Hábitos</NavLink>
            </nav>
        </header>
    )
}

export default Cabecalho