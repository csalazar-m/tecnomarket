/**
 * Productos - página que combina la lista de productos (padre) y el
 * carrito en una barra lateral.
 */
import React from 'react';
import ListaProductos from '../components/ListaProductos';
import Carrito from '../components/Carrito';

const Productos = ({ onAgregarAlCarrito, carrito, onCambiarCantidad, onQuitar, onVaciar }) => (
  <div className="container">
    <h2 className="mb-3">Productos</h2>
    <div className="row g-4">
      <div className="col-lg-8 col-xl-9">
        <ListaProductos onAgregarAlCarrito={onAgregarAlCarrito} carrito={carrito} />
      </div>
      <aside className="col-lg-4 col-xl-3">
        <Carrito
          compacto
          carrito={carrito}
          onCambiarCantidad={onCambiarCantidad}
          onQuitar={onQuitar}
          onVaciar={onVaciar}
        />
      </aside>
    </div>
  </div>
);

export default Productos;
