import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import HomePage from './HomePage.jsx';
import LoginPage from './LoginPage.jsx';
import RequestForm from './RequestForm.jsx';
import AdminPage from './AdminPage.jsx';
import ScrollToTop from './ScrollToTop.jsx';

function AppRoutes({ username, setUsername }) {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route path="/" element={<HomePage onStartRequest={() => navigate('/login')} />} />

      <Route
        path="/login"
        element={
          <LoginPage
            onBackHome={() => navigate('/')}
            onAuthenticated={(name) => {
              setUsername(name);
              navigate('/request');
            }}
          />
        }
      />

      <Route
        path="/request"
        element={
          username ? (
            <RequestForm username={username} onBackHome={() => navigate('/')} />
          ) : (
            // Direct link to /request with nobody logged in yet — send them to log in first.
            <Navigate to="/login" replace />
          )
        }
      />

      <Route path="/admin" element={<AdminPage />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  const [username, setUsername] = useState('');

  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutes username={username} setUsername={setUsername} />
    </BrowserRouter>
  );
}
