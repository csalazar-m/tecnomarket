/**
 * RutaProtegida - envuelve páginas que requieren sesión iniciada.
 * Si no hay usuario, redirige a /login recordando la página de origen.
 */
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import Cargando from './Cargando';

const RutaProtegida = ({ usuario, cargando, children }) => {
  const location = useLocation();

  if (cargando) return <Cargando texto="Verificando sesión..." />;

  if (!usuario) {
    return <Navigate to="/login" replace state={{ desde: location.pathname }} />;
  }

  return children;
};

export default RutaProtegida;
