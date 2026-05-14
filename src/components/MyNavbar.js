import React from 'react';
import { Link } from 'react-router-dom';

const MyNavbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark-custom border-neon sticky-top py-3">
      <div className="container">
        {/* Logo Kısmı - İkonlu */}
        <Link className="navbar-brand fw-bold fs-3 d-flex align-items-center gap-2" to="/">
          <i className="fa-solid fa-dumbbell text-orange"></i>
          <span>HİB <span className="text-orange">FITNESS</span></span>
        </Link>
        
        {/* Menü Linkleri */}
        <div className="navbar-nav ms-auto d-flex flex-row gap-4">
            <Link className="nav-link text-uppercase fw-bold text-white" to="/">Ana Sayfa</Link>
            <Link className="nav-link text-uppercase fw-bold text-white" to="/programs">
               <i className="fa-solid fa-list-check me-1 text-orange"></i> Programlar
            </Link>
        </div>
      </div>
    </nav>
  );
};

export default MyNavbar;