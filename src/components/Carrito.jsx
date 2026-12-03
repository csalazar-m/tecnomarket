/**
 * Carrito - Componente de CLASE y DINÁMICO.
 * Muestra el contenido del carrito que vive en el state de App.
 *
 * Props:
 *   carrito            arreglo de items
 *   compacto           true = versión resumida (barra lateral)
 *   onCambiarCantidad  callback(id, delta)   -> hijo -> padre
 *   onQuitar           callback(id)          -> hijo -> padre
 *   onVaciar           callback()            -> hijo -> padre
 */
import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { formatearCLP } from '../utils/formato';

class Carrito extends Component {
  calcularTotal() {
    return this.props.carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
  }

  renderItem(item) {
    const { compacto, onCambiarCantidad, onQuitar } = this.props;

    return (
      <li key={item.id} className="list-group-item">
        <div className="d-flex align-items-center gap-2">
          {!compacto && (
            <img src={item.imagen} alt="" width="64" height="48" className="rounded object-fit-cover" />
          )}
          <div className="flex-grow-1">
            <div className="fw-semibold small">{item.nombre}</div>
            <div className="text-muted small">
              {formatearCLP(item.precio)} × {item.cantidad} = {formatearCLP(item.precio * item.cantidad)}
            </div>
          </div>

          <div className="btn-group btn-group-sm" role="group" aria-label="Cantidad">
            <button className="btn btn-outline-secondary" onClick={() => onCambiarCantidad(item.id, -1)} aria-label="Restar uno">
              −
            </button>
            <span className="btn btn-outline-secondary disabled">{item.cantidad}</span>
            <button
              className="btn btn-outline-secondary"
              onClick={() => onCambiarCantidad(item.id, 1)}
              disabled={item.cantidad >= item.stock}
              aria-label="Sumar uno"
            >
              +
            </button>
          </div>

          <button className="btn btn-sm btn-outline-danger" onClick={() => onQuitar(item.id)} title="Quitar">
            <i className="bi bi-trash"></i>
          </button>
        </div>
      </li>
    );
  }

  render() {
    const { carrito, compacto, onVaciar } = this.props;

    return (
      <div className={`card shadow-sm ${compacto ? 'carrito-lateral' : ''}`}>
        <div className="card-header bg-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0">
            <i className="bi bi-cart3 me-2"></i>Carrito
          </h5>
          {carrito.length > 0 && (
            <button className="btn btn-sm btn-link text-danger" onClick={onVaciar}>
              Vaciar
            </button>
          )}
        </div>

        {carrito.length === 0 ? (
          <div className="card-body text-center text-muted">
            <i className="bi bi-cart-x fs-1 d-block mb-2"></i>
            Tu carrito está vacío.
          </div>
        ) : (
          <>
            <ul className="list-group list-group-flush">
              {carrito.map((item) => this.renderItem(item))}
            </ul>
            <div className="card-footer bg-white">
              <div className="d-flex justify-content-between fs-5 mb-2">
                <span>Total</span>
                <strong>{formatearCLP(this.calcularTotal())}</strong>
              </div>
              <Link to="/pedido" className="btn btn-success w-100">
                Continuar con el pedido
              </Link>
            </div>
          </>
        )}
      </div>
    );
  }
}

export default Carrito;
