import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Card, Button, Form, Container } from "react-bootstrap";
import UserContext from "../UserContext"; // Make sure this path is correct
import "../styles.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setUser } = useContext(UserContext); // Access context
  const navigate = useNavigate(); // For redirection

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("https://fitnessapp-api-ln8u.onrender.com/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: username, // or use "username" depending on API
          password: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Save token
        localStorage.setItem("token", data.token);

        // Update user context
        setUser({ id: data.userId }); // Adjust based on what your API returns

        // Redirect to a protected page
        navigate("/workouts");
      } else {
        alert(data.message || "Login failed. Please check your credentials.");
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Something went wrong. Please try again later.");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
      }}
    >
      <Container className="d-flex justify-content-center">
        <Card className="p-4 shadow-sm" style={{ width: "100%", maxWidth: "400px" }}>
          <Card.Body>
            <h3 className="mb-4 text-center">Login</h3>
            <Form onSubmit={handleSubmit}>
              <Form.Group controlId="formUsername" className="mb-3">
                <Form.Control
                  type="text"
                  placeholder="Username or Email"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group controlId="formPassword" className="mb-3">
                <Form.Control
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </Form.Group>

              <div className="d-grid">
                <Button variant="primary" type="submit">
                  Login
                </Button>
              </div>
            </Form>

            <p className="mt-3 text-center text-muted">
              Don’t have an account?{" "}
              <Link to="/register" className="text-primary text-decoration-none">
                Register
              </Link>
            </p>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
}

export default Login;
