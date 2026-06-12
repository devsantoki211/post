import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CreatePost from './pages/CreatePost';
import Home from './pages/Home'; // 1. Import your new Home component

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} /> {/* 2. Set Home as the default root view */}
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/about" element={<div>About Page Content</div>} />
      </Routes>
    </Router>
  );
}

export default App;
