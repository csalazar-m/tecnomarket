/**
 * ProductoItem - Componente HIJO (componente de CLASE).
 *
 * Recibe por props (padre -> hijo):
 *   producto   objeto con los datos a mostrar
 *   enCarrito  unidades de este producto que ya están en el carrito
 *   onAgregar  callback del padre
 *
 * Al presionar el botón ejecuta this.props.onAgregar(producto)
 * (comunicación hijo -> padre).
 */
import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { formatearCLP } from '../utils/formato';

class ProductoItem extends Component {
  manejarClick = () => {
    this.props.onAgregar(this.props.producto);
  };

  render() {
    const { producto, enCarrito = 0 } = this.props;
    const sinStock = enCarrito >= producto.stock;

    return (
      <div className="card h-100 shadow-sm tarjeta-producto">
        <Link to={`/productos/${producto.id}`}>
          <img src={producto.imagen} className="card-img-top" alt={producto.nombre} />
        </Link>

        <div className="card-body d-flex flex-column">
          <span className="badge bg-secondary align-self-start mb-2">{producto.categoria}</span>
          <h5 className="card-title">{producto.nombre}</h5>
          <p className="card-text text-muted small flex-grow-1">{producto.descripcion}</p>
          <p className="fs-5 fw-bold text-primary mb-1">{formatearCLP(producto.precio)}</p>
          <small className="text-muted mb-3">
            Stock: {producto.stock}
            {enCarrito > 0 && ` · En tu carrito: ${enCarrito}`}
          </small>

          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-primary flex-grow-1"
              onClick={this.manejarClick}
              disabled={sinStock}
            >
              <i className="bi bi-cart-plus me-1"></i>
              {sinStock ? 'Sin stock' : 'Agregar'}
            </button>
            <Link to={`/productos/${producto.id}`} className="btn btn-outline-secondary" title="Ver detalle">
              <i className="bi bi-eye"></i>
            </Link>
          </div>
        </div>
      </div>
    );
  }
}

export default ProductoItem;
