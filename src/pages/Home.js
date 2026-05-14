import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="hero-section text-center d-flex align-items-center justify-content-center" style={{
        height: '90vh',
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white'
    }}>
      <div className="container">
        <h1 className="display-3 fw-bold">SINIRLARINI <span className="text-orange">ZORLA</span></h1>
        <p className="lead mb-4">Sadece bir spor salonu değil, bir yaşam tarzı. Profesyonel programlarla değişime başla.</p>
        <div className="d-grid gap-3 d-sm-flex justify-content-sm-center">
            <Link to="/programs" className="btn btn-orange btn-lg px-4 gap-3">PROGRAMLARI İNCELE</Link>
        </div>
      </div>
    </div>
  );
};

export default Home; // <--- BU SATIR HAYAT KURTARIR