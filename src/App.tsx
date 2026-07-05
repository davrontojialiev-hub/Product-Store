import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import "./assets/scss/main.scss";


const App: React.FC = () => {
  return (
    <Router>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="*" element={<h2>Страница не найдена</h2>} />
        </Routes>
      </main>
    </Router>
  );
};

export default App;