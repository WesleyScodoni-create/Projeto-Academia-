import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          🏋️ Academia 
        </Link>
        <ul className="navbar-menu">
          <li><Link to="/" className="navbar-link">Home</Link></li>
          <li><Link to="/alunos" className="navbar-link">Alunos</Link></li>
          <li><Link to="/alunos/cadastro" className="navbar-link-btn">+ Novo Aluno</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;