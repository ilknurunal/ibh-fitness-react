import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MyNavbar from './components/MyNavbar';

// DİKKAT: Aşağıdaki importlarda süslü parantez { } YOK!
import Home from './pages/Home';
import ProgramsPage from './pages/ProgramsPage';

import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <MyNavbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/programs" element={<ProgramsPage />} />
        </Routes>
      </div>
    </Router>
  );
}


export default App;