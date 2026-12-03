/** NoEncontrada - página 404 para rutas inexistentes. */
import React from 'react';
import { Link } from 'react-router-dom';

const NoEncontrada = () => (
  <div className="container text-center py-5">
    <h1 className="display-1 fw-bold text-primary">404</h1>
    <p className="lead">La página que buscas no existe.</p>
    <Link to="/" className="btn btn-primary">Ir al inicio</Link>
  </div>
);

export default NoEncontrada;
