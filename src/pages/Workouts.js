import { useState, useEffect } from "react";
import { Card, Button, Modal, Form, Row, Col } from "react-bootstrap";

// Use environment variable for API base URL
const API_URL = process.env.REACT_APP_API_URL;

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newWorkout, setNewWorkout] = useState({
    name: "",
    duration: "",
    status: "Incomplete",
  });

  useEffect(() => {
  if (!API_URL) {
    console.error("API_URL is not defined. Please set REACT_APP_API_URL in your environment.");
    alert("API base URL not configured. Please check your setup.");
    return;
  }

  const token = localStorage.getItem("token");
  if (!token) {
    console.warn("No token found. User might not be logged in.");
    return;
  }

  fetch(`${API_URL}/workouts/getMyWorkouts`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status} - ${res.statusText}`);
      return res.json();
    })
    .then((data) => {
      console.log("Fetched workouts:", data);
      setWorkouts(data.workouts || []);
    })
    .catch((err) => {
      console.error("Error fetching workouts:", err);
      alert("⚠ Failed to fetch workouts.");
    });
}, []);


const addWorkout = async (e) => {
  e.preventDefault();

  if (!API_URL) {
    alert("API base URL not configured. Cannot add workout.");
    return;
  }

  const token = localStorage.getItem("token");
  if (!token) {
    alert("You must be logged in to add a workout.");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/workouts/addWorkout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: newWorkout.name,
        duration: `${newWorkout.duration} mins`,
        dateAdded: new Date().toISOString(),
        status: newWorkout.status,
      }),
    });

    console.log("Response status:", response.status, response.statusText);

    const rawText = await response.text();
    console.log("Raw response text:", rawText);

    let data;
    try {
      data = JSON.parse(rawText);
    } catch {
      console.warn("Could not parse JSON. Using fallback.");
    }

    if (!response.ok) {
      const errorMessage = data?.message || rawText || `Error ${response.status}`;
      alert(`Failed to add workout: ${errorMessage}`);
      return;
    }

    const workoutToAdd = data?._id
      ? data
      : {
          ...newWorkout,
          duration: `${newWorkout.duration} mins`,
          dateAdded: new Date().toISOString(),
        };

    setWorkouts((prev) => [...prev, workoutToAdd]);
    setNewWorkout({ name: "", duration: "", status: "Incomplete" });
    setShowForm(false);
    alert("Workout added successfully.");
  } catch (err) {
    console.error("Error adding workout:", err);
    alert("An unexpected error occurred while adding the workout.");
  }
};




  return (
    <div>
      <h2>Your Workouts</h2>

      <Button id="addWorkout" onClick={() => setShowForm(true)}>
        Add Workout
      </Button>

      <Modal show={showForm} onHide={() => setShowForm(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add Workout</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={addWorkout}>
            <Form.Group className="mb-3">
              <Form.Label>Workout Name</Form.Label>
              <Form.Control
                type="text"
                value={newWorkout.name}
                onChange={(e) =>
                  setNewWorkout({ ...newWorkout, name: e.target.value })
                }
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Duration (minutes)</Form.Label>
              <Form.Control
                type="number"
                min="1"
                value={newWorkout.duration}
                onChange={(e) =>
                  setNewWorkout({ ...newWorkout, duration: e.target.value })
                }
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                value={newWorkout.status}
                onChange={(e) =>
                  setNewWorkout({ ...newWorkout, status: e.target.value })
                }
              >
                <option>Incomplete</option>
                <option>Complete</option>
              </Form.Select>
            </Form.Group>

            <Button type="submit" variant="primary">
              Save Workout
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      <Row className="mt-4">
        {workouts.map((w, i) => (
          <Col md={4} key={i} className="mb-4">
            <Card>
              <Card.Body>
                <Card.Title>{w.name}</Card.Title>
                <Card.Text>Duration: {w.duration} mins</Card.Text>
                <Card.Text>Status: {w.status}</Card.Text>
                <Card.Text>
                  Date Added:{" "}
                  {w.dateAdded
                    ? new Date(w.dateAdded).toLocaleDateString()
                    : "N/A"}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
