import { Link } from "react-router-dom"

function HabitCard ({id, nome, descricao = '',meta, categoria = 'Geral', ativo = true, diasFeitos = 0, onRemover, onAdd, onSubtract, onToggle}) {
    const metaAtingida = diasFeitos >= meta
    const mensagemMeta = metaAtingida ? 'Meta da semana atiginda!!' : `${diasFeitos} de ${meta} dias concluídos`
    
    return (
        <div className="habit-card">
            <div className="habit-card-cabecalho">
                <h3>{nome}</h3>
                <span style = {{color: ativo ? 'green' : 'blue' }}>{ativo ? 'Ativo' : 'Pausado'}</span>
            </div>
            <p>{descricao}</p>
            <small>Categoria: {categoria}</small>
            <p>{metaAtingida ? 'Meta da Semana Atingida!!' : `${diasFeitos} de ${meta} dias concluídos`}</p>
            {metaAtingida && <p>Parabéns! Você Manteve a Sequência Essa Semana</p>}

            <div className="HabitCardButton">
                <Link to={`/habito/${id}`} className="btn-detalhes">Ver Detalhes</Link>
                {onRemover && 
                (<button type="button" onClick={onRemover}>
                    Remover    
                </button>
                )}
                {onAdd && 
                (<button type="button" onClick={onAdd}>
                    +1 dia
                </button>
                )}
                {onSubtract && 
                (<button type="button" onClick={onSubtract}>
                    -1 dia
                </button>       
                )}  
                {onToggle && 
                (<button type="button" onClick={onToggle}>
                    {ativo ? 'Pausar' : 'Ativar'}
                </button>       
                )}
                </div>
        </div>
    )
}

export default HabitCard