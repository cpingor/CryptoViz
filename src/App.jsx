import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SymmetricPage from './pages/SymmetricPage';
import AsymmetricPage from './pages/AsymmetricPage';
import PostQuantumPage from './pages/PostQuantumPage';
import HashPage from './pages/HashPage';
import AlgorithmDetail from './pages/AlgorithmDetail';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/symmetric" element={<SymmetricPage />} />
          <Route path="/asymmetric" element={<AsymmetricPage />} />
          <Route path="/post-quantum" element={<PostQuantumPage />} />
          <Route path="/hash" element={<HashPage />} />
          <Route path="/algorithm/:category/:id" element={<AlgorithmDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;