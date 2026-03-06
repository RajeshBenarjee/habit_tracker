function HabitItem({ habit, completeHabit, deleteHabit }) {

  return (
    <div className="habit-card">

      <div>

        <h3>{habit.name}</h3>

        <p>🔥 Streak: {habit.streak}</p>

        {habit.completed && <span className="done">Completed Today</span>}

      </div>

      <div className="buttons">

        <button onClick={() => completeHabit(habit.id)}>
          {habit.completed ? "Undo" : "Complete"}
        </button>

        <button onClick={() => deleteHabit(habit.id)}>
          Delete
        </button>

      </div>

    </div>
  );

}

export default HabitItem;