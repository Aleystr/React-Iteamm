function SecaoHabitos({titulo, children}){
    return (
        <div className="SecaoHabitos">
            <section>
                <h2>{titulo}</h2>
                <div className="lista-habitos">
                    {children}
                </div>
            </section>
        </div>
    )
} 

export default SecaoHabitos