import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddHabit from "./pages/AddHabit";
import Stats from "./pages/Stats";
function App() {

  const [habits, setHabits] = useState([]);

  // Load habits from localStorage
  useEffect(() => {
    const savedHabits = JSON.parse(localStorage.getItem("habits"));
    if (savedHabits) {
      setHabits(savedHabits);
    }
  }, []);

  // Save habits
  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  // Add habit
  const addHabit = (name) => {
    const newHabit = {
      id: Date.now(),
      name,
      streak: 0,
      completed: false
    };

    setHabits([...habits, newHabit]);
  };

  // Complete habit
  const completeHabit = (id) => {
    const updated = habits.map((habit) => {
      if (habit.id === id) {
        return {
          ...habit,
          completed: !habit.completed,
          streak: habit.completed ? habit.streak - 1 : habit.streak + 1
        };
      }
      return habit;
    });

    setHabits(updated);
  };

  // Delete habit
  const deleteHabit = (id) => {
    setHabits(habits.filter((habit) => habit.id !== id));
  };

  return (
    <Router>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={
            <Home
              habits={habits}
              completeHabit={completeHabit}
              deleteHabit={deleteHabit}
            />
          }
        />

        <Route
          path="/add"
          element={<AddHabit addHabit={addHabit} />}
        />

        <Route
          path="/stats"
          element={<Stats habits={habits} />}
        />

      </Routes>

    </Router>
  );
}

export default App;