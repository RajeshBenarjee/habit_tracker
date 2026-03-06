import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddHabit({ addHabit }) {

  const [name, setName] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name) return;

    addHabit(name);

    setName("");

    navigate("/");
  };

  return (
    <div className="container">

      <h1>Add Habit</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter habit..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button type="submit">Add Habit</button>

      </form>

    </div>
  );
}

export default AddHabit;