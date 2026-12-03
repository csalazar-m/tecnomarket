/** CarritoPagina - ruta /carrito, muestra el carrito en versión completa. */
import React from 'react';
import { Link } from 'react-router-dom';
import Carrito from '../components/Carrito';

const CarritoPagina = (props) => (
  <div className="container" style={{ maxWidth: 800 }}>
    <div className="d-flex justify-content-between align-items-center mb-3">
      <h2 className="mb-0">Mi carrito</h2>
      <Link to="/productos" className="btn btn-outline-primary">
        <i className="bi bi-arrow-left me-1"></i>Seguir comprando
      </Link>
    </div>
    <Carrito {...props} compacto={false} />
  </div>
);

export default CarritoPagina;
