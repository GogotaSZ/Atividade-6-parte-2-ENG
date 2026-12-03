import React from 'react';
import { NavLink, Navigate, Routes, Route } from 'react-router-dom';
import AutorList from './components/AutorList';
import AutorForm from './components/AutorForm';
import LivroList from './components/LivroList';
import LivroForm from './components/LivroForm';
import './App.css';

export default function App() {
  return <>
    <header><strong>Biblioteca Web</strong><nav>
      <NavLink to="/autores">Autores</NavLink><NavLink to="/livros">Livros</NavLink>
    </nav></header>
    <main><Routes>
      <Route path="/" element={<Navigate to="/autores" replace />} />
      <Route path="/autores" element={<AutorList />} />
      <Route path="/autores/novo" element={<AutorForm />} />
      <Route path="/autores/editar/:id" element={<AutorForm />} />
      <Route path="/livros" element={<LivroList />} />
      <Route path="/livros/novo" element={<LivroForm />} />
      <Route path="/livros/editar/:id" element={<LivroForm />} />
    </Routes></main>
  </>;
}
