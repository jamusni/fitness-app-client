import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, Button, Form, Container } from "react-bootstrap";
import "../styles.css";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); // for redirecting after successful registration

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("https://fitnessapp-api-ln8u.onrender.com/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: username, password }), // ✅ or use `username` if that's what your API expects
      });

      const data = await response.json();

      if (response.ok) {
        alert("Registration successful! You can now log in.");
        navigate("/login"); // ✅ redirect to login page
      } else {
        alert(data.message || "Registration failed. Please try again.");
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert("An error occurred during registration.");
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "85vh" }}>
      <Card className="p-4 shadow-sm" style={{ width: "100%", maxWidth: "400px" }}>
        <Card.Body>
          <h3 className="mb-4 text-center">Register</h3>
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
                Register
              </Button>
            </div>
          </Form>

          <p className="mt-3 text-center text-muted">
            Already have an account?{" "}
            <Link to="/login" className="text-primary text-decoration-none">
              Login
            </Link>
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Register;
