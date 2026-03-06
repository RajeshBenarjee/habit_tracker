import HabitList from "../components/HabitList";

function Home({ habits, completeHabit, deleteHabit }) {

  return (
    <div className="container">

      <h1>Habit Dashboard</h1>

      {habits.length === 0 ? (
        <p>No habits added yet.</p>
      ) : (
        <HabitList
          habits={habits}
          completeHabit={completeHabit}
          deleteHabit={deleteHabit}
        />
      )}

    </div>
  );

}

export default Home;