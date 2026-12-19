import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';
import PasswordField from '../components/PasswordField';

function SignUpPage() {
  useDocumentTitle('Sign up');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('volunteer');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSignUp = async (event) => {
    event.preventDefault();
    setMessage('');
    if (!name.trim()) {
      setMessage('Please enter your name.');
      return;
    }
    if (!validateEmail(email)) {
      setMessage('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setMessage('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post('/api/auth/signup', { name, email, password, role });
      if (response.status === 201 && response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('token', response.data.token);
        navigate('/dashboard');
      } else {
        setMessage(response.data.message || 'Sign-up failed');
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Sign-up failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center auth-shell">
      <div className="glass-card p-5 auth-card">
        <h1 className="text-center mb-4 text-gradient">Create Account</h1>

        <fieldset className="role-toggle mb-4">
          <legend className="visually-hidden">Account type</legend>
          <div className="btn-group w-100" role="radiogroup" aria-label="Account type">
            <label className={`role-toggle__option${role === 'volunteer' ? ' is-selected' : ''}`}>
              <input
                type="radio"
                name="role"
                value="volunteer"
                checked={role === 'volunteer'}
                onChange={() => setRole('volunteer')}
              />
              Volunteer
            </label>
            <label className={`role-toggle__option${role === 'organization' ? ' is-selected' : ''}`}>
              <input
                type="radio"
                name="role"
                value="organization"
                checked={role === 'organization'}
                onChange={() => setRole('organization')}
              />
              Organization
            </label>
          </div>
        </fieldset>

        <form className="mt-2" onSubmit={handleSignUp}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label text-uppercase small fw-bold">
              {role === 'organization' ? 'Organization Name' : 'Full Name'}
            </label>
            <input
              type="text"
              className="form-control"
              id="name"
              name="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              autoComplete={role === 'organization' ? 'organization' : 'name'}
              enterKeyHint="next"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label text-uppercase small fw-bold">
              Email address
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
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
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            minLength={6}
            enterKeyHint="done"
          />
          <p className="small text-muted mb-3" id="password-constraints">
            Use at least 6 characters.
          </p>
          <button type="submit" id="sign-up" className="btn btn-primary-glow w-100" disabled={loading}>
            {loading ? 'Registering...' : 'Sign Up'}
          </button>
        </form>
        {message && (
          <p className="mt-3 text-center text-danger" role="alert">
            {message}
          </p>
        )}

        <div className="text-center mt-4">
          <p className="small text-muted">
            Already have an account?{' '}
            <Link to="/login" className="text-accent text-decoration-none fw-bold">
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignUpPage;
