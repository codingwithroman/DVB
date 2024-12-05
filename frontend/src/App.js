import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Verhuizingen from './components/Verhuizingen';
import Klanten from './components/Klanten';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/verhuizingen" element={<Verhuizingen />} />
          <Route path="/klanten" element={<Klanten />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
