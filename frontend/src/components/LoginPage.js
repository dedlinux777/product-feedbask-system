// src/components/LoginPage.js
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom'; // <-- 1. IMPORT Link
import { Form, Button, Card, Container, Alert } from 'react-bootstrap';

function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false); // <-- Add loading state
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      setLoading(true); // <-- Set loading
      await login(username, password);
      navigate('/admin'); // Redirect to admin dashboard on success
    } catch (err) {
      setError('Failed to log in. Check credentials.');
    }
    setLoading(false); // <-- Unset loading
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
      <Card style={{ width: '400px' }}>
        <Card.Body>
          <h2 className="text-center mb-4">Admin Login</h2>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group id="username" className="mb-3"> {/* <-- Added mb-3 */}
              <Form.Label>Username</Form.Label>
              <Form.Control type="text" onChange={(e) => setUsername(e.target.value)} required />
            </Form.Group>
            <Form.Group id="password"
              className="mt-3">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" onChange={(e) => setPassword(e.target.value)} required />
            </Form.Group>
            <Button disabled={loading} className="w-100 mt-4" type="submit"> {/* <-- Added disabled */}
              Log In
            </Button>
          </Form>
        </Card.Body>
        {/* --- 2. ADD THIS FOOTER --- */}
        <Card.Footer className="text-center py-3">
          Need an account? <Link to="/register">Register</Link>
        </Card.Footer>
        {/* ------------------------- */}
      </Card>
    </Container>
  );
}

export default LoginPage;