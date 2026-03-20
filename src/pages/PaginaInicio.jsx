import {Link} from 'react-router-dom'
import {useHabits} from '../contexts/HabitContext.jsx'

function PaginaInicio(){
    const {habits} = useHabits()

    const habitosAtivos = habits.filter(h => h.ativo).length

    return(
        <main className='pagina-inicio'>
            <h1>Meus Hábitos Diários</h1>
            <p>Construindo uma rotina melhor, um hábito de cada vez.</p>
            <div className='resumo'>
                <div className='resumo-card'>
                    <strong>{habits.length}</strong>
                    <span>Hábitos Cadastrados</span>
                </div>
                <div className='resumo-card'>
                    <strong>{habitosAtivos}</strong>
                    <span>Ativos agora</span>
                </div>
            </div>
            <Link to="/habitos" className='btn-primario'>
                Ver Meus Hábitos ⭢
            </Link>
        </main>
    )
}

export default PaginaInicio