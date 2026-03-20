import { useState, useRef } from 'react'
import HabitCard from "./HabitCard"
import {useHabits} from '../contexts/HabitContext.jsx'
import { useNavigate } from 'react-router-dom'

function HabitList (){
    
    const {habits, removerHabit, adicionarHabit, adicionarDia, diminuirDia, limparHistorico, toggleAtivo} = useHabits()
    const navigate = useNavigate()
    const [form, setForm] = useState({
        novoNome: '',
        novaDescricao: '',
        novaCategoria: '',
        novaMeta: '7'
    })
    
    const [erroNome, setErroNome] = useState('')
    const nomeInputRef = useRef(null)
    
    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
        if (name === 'novoNome') {
            if (value.length > 0 && value.length < 3) {
                setErroNome('O nome deve ter pelo menos 3 caracteres')
            } else {
                setErroNome('')
            }
        }
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        if (!form .novoNome.trim() || erroNome) {
            nomeInputRef.current?.focus()
            return
        }
        const novoHabit = {
            id: Date.now(),
            nome: form.novoNome,
            descricao: form.novaDescricao,
            meta: parseInt(form.novaMeta) || 7,
            ativo: true,
            diasFeitos: 0,
            categoria: form.novaCategoria || 'Geral',
        }

        adicionarHabit(novoHabit)
        setForm({novoNome: '',
                novaDescricao: '',
                novaCategoria: '',
                novaMeta: '7'
         })
        setErroNome('')
        nomeInputRef.current?.focus()
        navigate('/habitos')
    }
    
    if (!habits) return null

    return(
        <section>
            <form onSubmit={handleSubmit} className='habit-form'>
                <div>
                    <label>
                        Nome do hábito
                        <input
                        type = 'text'
                        name='novoNome'
                        value={form.novoNome}
                        onChange={handleChange}
                        ref={nomeInputRef}
                        />
                        {erroNome && <p style={{color: 'red', fontSize: '0.9em'}}>{erroNome}</p>}
                    </label>
                </div>
                <div>
                    <label>
                        Descrição                        
                        <input
                        type = 'text'
                        name='novaDescricao'
                        value={form.novaDescricao}
                        onChange={handleChange}
                        />
                    </label>
                </div>
                <div>
                    <label>
                        Categoria
                        <input
                        type = 'text'
                        name='novaCategoria'
                        value={form.novaCategoria}
                        onChange={handleChange}
                        />
                    </label>
                </div>
                <div>
                    <label>
                        Meta (dias por semana)
                        <input
                        type = 'number'
                        name='novaMeta'
                        min='1'
                        max='7'
                        value={form.novaMeta}
                        onChange={handleChange}
                        />
                    </label>
                </div>
                <div>
                    <button type='submit'>Adicionar Hábito</button>
                </div>
            </form>
            <form onSubmit={limparHistorico} className='clear-form'>
                <button type='submit'>Limpar Histórico</button>
            </form>
            <div className='habitList'>
                <ul>
                    {habits.length === 0 && <p>Nenhum hábito cadastrado ainda.</p>}
                    {habits.map((habit) => (
                        <HabitCard
                            key={habit.id}
                            id={habit.id}
                            nome={habit.nome}
                            descricao={habit.descricao}
                            meta={habit.meta}
                            ativo={habit.ativo}
                            diasFeitos={habit.diasFeitos}
                            categoria={habit.categoria}
                            onRemover={() => removerHabit(habit.id)}
                            onAdd={() => adicionarDia(habit.id)}
                            onSubtract={() => diminuirDia(habit.id)}
                            onToggle={() => toggleAtivo(habit.id)}
                        />
                ))}
                </ul>
            </div>
        </section>
    )
}
export default HabitList