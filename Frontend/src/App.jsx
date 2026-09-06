import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import SetupSite from './components/SetupSite';
import SuccessPage from './components/SuccessPage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/setup" element={<SetupSite />} />
        <Route path="/success" element={<SuccessPage />} />

        <Route path="/admin/*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
