import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PasswordField from '../components/PasswordField';

function LoginPage() {
  useDocumentTitle('Log in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      const response = await axios.post('/api/auth/login', { email, password });
      if (response.status === 200 && response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('token', response.data.token);
        navigate('/dashboard');
      } else {
        setMessage(response.data.message || 'Login failed');
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center auth-shell">
      <div className="glass-card p-5 auth-card">
        <div className="text-center mb-4">
          <h1 className="mb-2 text-gradient">Welcome Back</h1>
          <p className="text-muted">Sign in to continue your journey</p>
        </div>

        <form onSubmit={handleLogin} noValidate={false}>
          <div className="mb-4">
            <label htmlFor="email" className="form-label text-uppercase small fw-bold">
              Email Address
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              placeholder="name@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="username"
              inputMode="email"
              enterKeyHint="next"
              spellCheck={false}
              autoCapitalize="none"
              autoCorrect="off"
            />
          </div>

          <PasswordField
            id="password"
            name="password"
            label="Password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            enterKeyHint="done"
          />

          <button type="submit" className="btn btn-primary-glow w-100 mb-3" disabled={isLoading}>
            {isLoading ? 'Signing In...' : 'Log In'}
          </button>
        </form>

        {message && (
          <div className="alert alert-danger mt-3 text-center" role="alert">
            {message}
          </div>
        )}

        <div className="text-center mt-4">
          <p className="small text-muted">
            Don't have an account?{' '}
            <Link to="/signup" className="text-accent text-decoration-none fw-bold">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
