import HabitItem from "./HabitItem";

function HabitList({ habits, completeHabit, deleteHabit }) {

  return (
    <div>

      {habits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          completeHabit={completeHabit}
          deleteHabit={deleteHabit}
        />
      ))}

    </div>
  );

}

export default HabitList;