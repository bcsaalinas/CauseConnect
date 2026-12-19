import React from 'react';
import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';

function WelcomePage() {
  useDocumentTitle('Welcome');
  return (
    <div className="container mt-5">
      <h1 className="text-center">Welcome</h1>
      <p className="text-center">Thank you for signing up. Explore organizations and opportunities near you.</p>
      <p className="text-center">
        <Link to="/directory" className="btn btn-pill btn-pill-primary">
          Open the directory
        </Link>
      </p>
    </div>
  );
}

export default WelcomePage;
