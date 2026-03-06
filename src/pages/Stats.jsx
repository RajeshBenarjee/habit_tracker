function Stats({ habits }) {

  const total = habits.length;

  const completed = habits.filter(h => h.completed).length;

  const longest = habits.length
    ? Math.max(...habits.map(h => h.streak))
    : 0;

  return (
    <div className="container">

      <h1>Habit Statistics</h1>

      <p>Total Habits: {total}</p>

      <p>Completed Today: {completed}</p>

      <p>Longest Streak: {longest}</p>

    </div>
  );
}

export default Stats;   