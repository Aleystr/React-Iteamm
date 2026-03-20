import {Link} from 'react-router-dom'

function PageNotFound() {
    return (
        <main className='pagina-404'>
            <h1>404 - Página Não Encontrada</h1>
            <p>Esta Página Não Existe</p>
            <Link to = "/">Voltar Para o Início</Link>
        </main>
    )
}

export default PageNotFound