/** Cargando - spinner de Bootstrap reutilizable (componente funcional). */
import React from 'react';

const Cargando = ({ texto = 'Cargando...' }) => (
  <div className="text-center py-5">
    <div className="spinner-border text-primary" role="status" aria-hidden="true"></div>
    <p className="mt-2 text-muted">{texto}</p>
  </div>
);

export default Cargando;
