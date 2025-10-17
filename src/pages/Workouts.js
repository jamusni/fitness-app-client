import { useState, useEffect } from "react";

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newWorkout, setNewWorkout] = useState({
    name: "",
    duration: "",
    status: "Incomplete",
  });

  useEffect(() => {
    fetch("https://fitnessapp-api-ln8u.onrender.com/getMyWorkouts", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => res.json())
      .then((data) => setWorkouts(data.workouts || []));
  }, []);

  const addWorkout = (e) => {
    e.preventDefault();
    fetch("https://fitnessapp-api-ln8u.onrender.com/addWorkout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(newWorkout),
    })
      .then((res) => res.json())
      .then((data) => {
        setWorkouts([...workouts, data]);
        setShowForm(false);
      });
  };

  return (
    <div>
      <h2>Your Workouts</h2>
      <button id="addWorkout" onClick={() => setShowForm(!showForm)}>
        Add Workout
      </button>

      {showForm && (
        <form onSubmit={addWorkout}>
          <input
            type="text"
            placeholder="Workout name"
            value={newWorkout.name}
            onChange={(e) =>
              setNewWorkout({ ...newWorkout, name: e.target.value })
            }
            required
          />
          <input
            type="number"
            placeholder="Duration (mins)"
            value={newWorkout.duration}
            onChange={(e) =>
              setNewWorkout({ ...newWorkout, duration: e.target.value })
            }
            required
          />
          <button type="submit">Save Workout</button>
        </form>
      )}

      <div>
        {workouts.map((w, i) => (
          <div key={i}>
            <h4>{w.name}</h4>
            <p>Duration: {w.duration} mins</p>
            <p>Status: {w.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
