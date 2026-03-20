import { useHabits } from "../contexts/HabitContext";
function Welcome({nomeUsuario}){

  const { habits } = useHabits();
  const totalHabitos = habits.length;
  const habitosAtivos = habits.filter(habit => habit.ativo).length;

  return(
    <div className = "Welcome">
      <h2>OLÁ,{nomeUsuario.toUpperCase()}!!</h2>
      <p>VOCÊ TEM <strong>{totalHabitos}</strong> hábito(s) cadastrado(s).</p>
      <p>Média Diária: {(totalHabitos*30).toFixed(0)} atividades por mês</p>
    </div>
  ) 
}

export default Welcome