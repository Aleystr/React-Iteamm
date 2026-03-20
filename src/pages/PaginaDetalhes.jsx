import { useParams, useNavigate } from "react-router-dom";
import { useHabits } from "../contexts/HabitContext";

function PaginaDetalhes () {
    const { id } = useParams()
    const { habits, removerHabit } = useHabits()
    const navigate = useNavigate()
    const habit = habits.find(h => h.id === Number(id))

    if (!habit) {
        return (
            <main className="pagina-detalhes">
                <h1>Hábito não encontrado</h1>
                <button onClick = {() => navigate("/habitos")}>⬅ Voltar para a lista de hábitos</button>
            </main>
        )
    }

    const metaAtingida = habit.diasFeitos >= habit.meta
    const handleRemover = () => {
        removerHabit(habit.id)
        navigate("/habitos")
    }

    return (
        <main className="pagina-detalhe">
            <button onClick = {() => navigate(-1) } className="btn-voltar">⬅ Voltar</button>
            <div className="detalhe-info">
                <h1>{habit.nome}</h1>
                <p>{habit.descricao}</p>
                <ul className="detalhe-info">
                    <li><strong>Categoria:</strong> {habit.categoria || 'Geral'}</li>
                    <li><strong>Meta Semanal:</strong> {habit.meta}</li>
                    <li><strong>Dias Feitos:</strong> {habit.diasFeitos}</li>
                    <li><strong>Status:</strong>{''}<span style={{color: habit.ativo ? 'green' : 'blue' }}>{habit.ativo ? 'Ativo' : 'Pausado'}</span></li>
                    <li>{metaAtingida && (<li>Meta da Semana Atingida!!</li>)}</li>
                </ul>
                <button onClick={handleRemover} className="btn-remover">Remover Hábito</button>
            </div>
        </main>
    )
}

export default PaginaDetalhes