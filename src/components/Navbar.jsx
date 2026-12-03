/**
 * Navbar - Componente FUNCIONAL y DINÁMICO.
 * Cambia según las props: cantidad del carrito y usuario conectado.
 */
import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

const Navbar = ({ cantidadCarrito, usuario, onCerrarSesion }) => {
  const navigate = useNavigate();

  const manejarSalir = async () => {
    await onCerrarSesion(); // comunicación hijo -> padre
    navigate('/');
  };

  const claseLink = ({ isActive }) => `nav-link${isActive ? ' active fw-semibold' : ''}`;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src="./img/logo.svg" alt="" width="30" height="30" />
          TecnoMarket
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuPrincipal"
          aria-controls="menuPrincipal"
          aria-expanded="false"
          aria-label="Abrir menú"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menuPrincipal">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className={claseLink} to="/" end>Inicio</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={claseLink} to="/productos">Productos</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={claseLink} to="/pedido">Hacer pedido</NavLink>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-2 flex-wrap">
            <Link to="/carrito" className="btn btn-light position-relative" aria-label="Ver carrito">
              <i className="bi bi-cart3"></i>
              {cantidadCarrito > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cantidadCarrito}
                </span>
              )}
            </Link>

            {usuario ? (
              <>
                <Link to="/perfil" className="btn btn-outline-light">
                  <i className="bi bi-person-circle me-1"></i>
                  {usuario.displayName || usuario.email}
                </Link>
                <button className="btn btn-warning" onClick={manejarSalir}>
                  Salir
                </button>
              </>
            ) : (
              <Link to="/login" className="btn btn-outline-light">
                <i className="bi bi-box-arrow-in-right me-1"></i>Ingresar
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
