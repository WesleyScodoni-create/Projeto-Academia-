import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import AlunosListagem from './pages/alunos/AlunosListagem';
import AlunosCadastro from './pages/alunos/AlunosCadastro';
import AlunosDetalhes from './pages/alunos/AlunosDetalhes';
import AlunosEdicao from './pages/alunos/AlunosEdicao';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/alunos" element={<AlunosListagem />} />
            <Route path="/alunos/cadastro" element={<AlunosCadastro />} />
            <Route path="/alunos/:id" element={<AlunosDetalhes />} />
            <Route path="/alunos/:id/editar" element={<AlunosEdicao />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;