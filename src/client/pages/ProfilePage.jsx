import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';

function ProfilePage() {
  useDocumentTitle('Profile');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) return;
    try {
      setUser(JSON.parse(storedUser));
    } catch {
      setUser(null);
    }
  }, []);

  if (!user) {
    return (
      <div className="container mt-5" style={{ maxWidth: '400px' }}>
        <h1 className="text-center mb-3">Profile</h1>
        <p className="text-center">Log in to view your profile settings.</p>
        <p className="text-center">
          <Link to="/login" className="btn btn-pill btn-pill-primary">
            Log in
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <h1 className="text-center mb-3">Profile</h1>
      <div className="card p-4 shadow-sm" style={{ borderRadius: '1rem' }}>
        <p className="mb-2"><strong>Name:</strong> {user.name}</p>
        <p className="mb-2"><strong>Email:</strong> {user.email}</p>
        <p className="mb-0 mt-3">Manage your account details from the dashboard.</p>
        <p className="mb-0 mt-3">
          <Link to="/dashboard">Go to dashboard</Link>
        </p>
      </div>
    </div>
  );
}

export default ProfilePage;
