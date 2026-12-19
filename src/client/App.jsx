import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import SkipLink from './components/SkipLink';
import ScrollManager from './components/ScrollManager';
import { useGSAPAnimation } from './hooks/useGSAPAnimation';

const HomePage = lazy(() => import('./pages/HomePage'));
const DirectoryPage = lazy(() => import('./pages/DirectoryPage'));
const SDGPage = lazy(() => import('./pages/SDGPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const WelcomePage = lazy(() => import('./pages/WelcomePage'));
const LoginPage = lazy(() => import('./pages/LoginPage.jsx'));
const SignUpPage = lazy(() => import('./pages/SignUpPage.jsx'));
const ProfilePage = lazy(() => import('./pages/ProfilePage.jsx'));

function RouteFallback() {
  return (
    <div className="content-max page-section" role="status">
      <progress aria-label="Loading page" />
      <p className="mt-3 mb-0">Loading page…</p>
    </div>
  );
}

function MainRoutes() {
  const location = useLocation();
  const flushHome = location.pathname === '/';
  return (
    <main
      id="main-content"
      className={flushHome ? 'page-main page-main--flush' : 'page-main'}
      tabIndex={-1}
    >
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/directory" element={<DirectoryPage />} />
          <Route path="/sdgs" element={<SDGPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/welcome" element={<WelcomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </main>
  );
}

function App() {
  useGSAPAnimation();
  return (
    <>
      <SkipLink />
      <Header />
      <ScrollManager />
      <MainRoutes />
      <Footer />
    </>
  );
}

export default App;
