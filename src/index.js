import React from 'react';
import ReactDOM from 'react-dom/client';

// 1. ÖNCE BOOTSTRAP (Zemin)
import 'bootstrap/dist/css/bootstrap.min.css'; 

// 2. SONRA BİZİM STİLLER (Boya)
// index.css veya App.css burada olmalı ki Bootstrap'i ezebilsin
import './index.css'; 
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css'; // Bootstrap burada olmalı

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);