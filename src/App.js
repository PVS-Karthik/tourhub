import React, { useState, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ExplorePage from './pages/ExplorePage';
import PlaceDetailPage from './pages/PlaceDetailPage';
import PlannerPage from './pages/PlannerPage';
import SavedPage from './pages/SavedPage';
import AdminPage from './pages/AdminPage';
import AuthPage from './pages/AuthPage';
import SharedTripPage from './pages/SharedTripPage';
import SeasonsPage from './pages/SeasonsPage';
import StateItinerariesPage from './pages/StateItinerariesPage';
import './styles/app.css';

function App() {
  const [toast, setToast] = useState('');

  const notify = useCallback((message) => {
    setToast(message);
    window.clearTimeout(window.__tourhubToastTimer);
    window.__tourhubToastTimer = window.setTimeout(() => setToast(''), 3200);
  }, []);

  return (
    <AuthProvider>
      <Router basename={process.env.PUBLIC_URL || ''} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <div style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<ExplorePage notify={notify} />} />
              <Route path="/dashboard" element={<Navigate to="/" replace />} />
              <Route path="/places/:slug" element={<PlaceDetailPage notify={notify} />} />
              <Route path="/seasons" element={<SeasonsPage notify={notify} />} />
              <Route path="/itineraries" element={<StateItinerariesPage notify={notify} />} />
              <Route path="/planner" element={<PlannerPage notify={notify} />} />
              <Route path="/trips/shared/:token" element={<SharedTripPage />} />
              <Route path="/saved" element={<SavedPage notify={notify} />} />
              <Route path="/admin" element={<AdminPage notify={notify} />} />
              <Route path="/login" element={<AuthPage notify={notify} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
          <footer className="footer">
            <div className="container footer-inner">
              <span><strong>TourHub v3.0</strong> — India Travel Encyclopedia, Live Weather &amp; State Itinerary Atlas</span>
              <span>28 States · 8 UTs · Open-Meteo Live Weather · Zero Price Packages</span>
            </div>
          </footer>
          {toast && (
            <div className="toast" role="status" aria-live="polite">
              {toast}
            </div>
          )}
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
