/**
 * DetalleProducto - ruta CON parámetro: /productos/:id
 * Componente funcional: lee el parámetro con useParams() y carga el
 * producto con useEffect (equivalente funcional de componentDidMount /
 * componentDidUpdate cuando cambia el id).
 */
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Cargando from '../components/Cargando';
import { obtenerProductoPorId } from '../services/productosService';
import { formatearCLP } from '../utils/formato';

const DetalleProducto = ({ onAgregarAlCarrito }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [agregado, setAgregado] = useState(false);

  useEffect(() => {
    let activo = true; // evita actualizar el estado si el componente se desmonta
    setCargando(true);
    obtenerProductoPorId(id)
      .then((p) => activo && setProducto(p))
      .finally(() => activo && setCargando(false));
    return () => {
      activo = false;
    };
  }, [id]);

  const manejarAgregar = () => {
    onAgregarAlCarrito(producto);
    setAgregado(true);
  };

  if (cargando) return <Cargando />;

  if (!producto) {
    return (
      <div className="container">
        <div className="alert alert-warning">
          No existe un producto con el id <strong>{id}</strong>.{' '}
          <Link to="/productos">Volver al catálogo</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/productos">Productos</Link></li>
          <li className="breadcrumb-item active" aria-current="page">{producto.nombre}</li>
        </ol>
      </nav>

      <div className="row g-4 align-items-center">
        <div className="col-md-6">
          <img src={producto.imagen} alt={producto.nombre} className="img-fluid rounded-4 shadow" />
        </div>
        <div className="col-md-6">
          <span className="badge bg-secondary">{producto.categoria}</span>
          <h1 className="mt-2">{producto.nombre}</h1>
          <p className="lead">{producto.descripcion}</p>
          <p className="display-6 text-primary fw-bold">{formatearCLP(producto.precio)}</p>
          <p className="text-muted">Stock disponible: {producto.stock} unidades</p>

          <div className="d-flex gap-2 flex-wrap">
            <button className="btn btn-primary btn-lg" onClick={manejarAgregar}>
              <i className="bi bi-cart-plus me-1"></i>Agregar al carrito
            </button>
            <button className="btn btn-outline-secondary btn-lg" onClick={() => navigate(-1)}>
              Volver
            </button>
          </div>

          {agregado && (
            <div className="alert alert-success mt-3">
              Producto agregado. <Link to="/carrito">Ver carrito</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetalleProducto;
