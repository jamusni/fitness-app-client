import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Container, Spinner, Alert } from "react-bootstrap";
import UserProvider from "./UserContext";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Workouts from "./pages/Workouts";

// Components
import Navbar from "./components/Navbar";

function App() {
  const [user, setUser] = useState({ id: null });
  const [loadingUser, setLoadingUser] = useState(true);
  const [userError, setUserError] = useState(null);

  const unsetUser = () => {
    localStorage.clear();
    setUser({ id: null });
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoadingUser(false);
      return;
    }

    fetch("https://fitnessapp-api-ln8u.onrender.com/users/details", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch user: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (data.user) {
          setUser({ id: data.user._id });
        } else {
          setUser({ id: null });
        }
        setLoadingUser(false);
      })
      .catch((err) => {
        console.error("Error fetching user details:", err);
        setUserError(err.message);
        setLoadingUser(false);
      });
  }, []);

  if (loadingUser) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  if (userError) {
    return (
      <Container className="py-5">
        <Alert variant="danger">Error loading user data: {userError}</Alert>
      </Container>
    );
  }

  return (
    <UserProvider value={{ user, setUser, unsetUser }}>
      <Router>
        {/* Navbar visible across all pages */}
        <Navbar />

        {/* Container to hold page content */}
        <Container className="py-5">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/workouts" element={<Workouts />} />
          </Routes>
        </Container>
      </Router>
    </UserProvider>
  );
}

export default App;
