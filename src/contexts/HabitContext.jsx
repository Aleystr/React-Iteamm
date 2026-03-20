import { createContext, useContext, useState,useEffect } from "react";

export const HabitsContext = createContext(null)
export function HabitsProvider ({children}) {
    const [habits, setHabits] = useState(() => {
    // Esta função executa UMA VEZ — na montagem
        const stored = localStorage.getItem('my-daily-habits')

    // Se não há nada salvo — usa o array inicial
        if (!stored) return [
        { id: 1, nome: 'Exercício',  descricao: 'Treino de força',   meta: 5, ativo: true,  diasFeitos: 2 },
        { id: 2, nome: 'Leitura',    descricao: 'Livro ou artigo',   meta: 7, ativo: true,  diasFeitos: 3 },
        { id: 3, nome: 'Meditação',  descricao: 'Respiração e foco', meta: 7, ativo: false, diasFeitos: 0 },
        { id: 4, nome: 'Hidratação', descricao: 'Beber 2L de água',  meta: 7, ativo: true,  diasFeitos: 6 },
        ]

  // Se há dados salvos — tenta fazer o parse
        try {
            return JSON.parse(stored)
        } catch {
            // Se o JSON estiver corrompido — volta pro array inicial
            return []
        }
    })

    const toggleAtivo = (id) => {
        setHabits(prev => prev.map(h => id === h.id ? {...h, ativo: !h.ativo } : h ))
    }
    useEffect(() => {
        localStorage.setItem('my-daily-habits', JSON.stringify(habits))
    } ,[habits])
    

    const adicionarHabit = (novoHabit) => {
        setHabits(prev => [...prev, novoHabit])
    }

    const removerHabit = (id) => {
        setHabits(prev => prev.filter(h => h.id !== id))
    }

    const adicionarDia = (id) => {
        setHabits(habits.map(habit => {
            if (habit.id === id && habit.diasFeitos < habit.meta) {
                return { ...habit, diasFeitos: habit.diasFeitos + 1 }
            }
            return habit
        }))
    }

    const diminuirDia = (id) => {
        setHabits(habits.map(habit => {
            if (habit.id === id && habit.diasFeitos > 0) {
                return { ...habit, diasFeitos: habit.diasFeitos - 1 }
            }
            return habit
        }))
    }

    const limparHistorico = () => 
    {
        localStorage.removeItem('my-daily-habits')
            setHabits([
            { id: 1, nome: 'Exercício',  descricao: 'Treino de força',   meta: 5, ativo: true,  diasFeitos: 2 },
            { id: 2, nome: 'Leitura',    descricao: 'Livro ou artigo',   meta: 7, ativo: true,  diasFeitos: 3 },
            { id: 3, nome: 'Meditação',  descricao: 'Respiração e foco', meta: 7, ativo: false, diasFeitos: 0 },
            { id: 4, nome: 'Hidratação', descricao: 'Beber 2L de água',  meta: 7, ativo: true,  diasFeitos: 6 },
        ])
    }
    return (
        <HabitsContext.Provider value = {{habits, adicionarHabit, removerHabit, adicionarDia, diminuirDia, limparHistorico, toggleAtivo}}>{children}</HabitsContext.Provider>
    )
}

export function useHabits() {
    return useContext(HabitsContext)
}

