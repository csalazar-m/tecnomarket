/** Inicio - página de bienvenida (componente funcional estático). */
import React from 'react';
import { Link } from 'react-router-dom';

const beneficios = [
  { icono: 'bi-truck', titulo: 'Despacho a todo Chile', texto: 'Recibe tu pedido en 48 a 72 horas hábiles.' },
  { icono: 'bi-shield-check', titulo: 'Compra segura', texto: 'Tus datos quedan protegidos con Firebase.' },
  { icono: 'bi-phone', titulo: 'También en Android', texto: 'Descarga nuestra app y compra desde tu celular.' }
];

const Inicio = () => (
  <div className="container">
    <section className="p-4 p-md-5 mb-4 rounded-4 hero text-white">
      <h1 className="display-5 fw-bold">Tecnología al mejor precio</h1>
      <p className="lead col-lg-8">
        Notebooks, celulares, audio y accesorios. Arma tu carrito, completa tu pedido y recíbelo en
        casa.
      </p>
      <Link to="/productos" className="btn btn-light btn-lg">
        Ver productos <i className="bi bi-arrow-right"></i>
      </Link>
    </section>

    <div className="row g-4">
      {beneficios.map((b) => (
        <div className="col-md-4" key={b.titulo}>
          <div className="card h-100 border-0 shadow-sm text-center p-3">
            <i className={`bi ${b.icono} fs-1 text-primary`}></i>
            <h5 className="mt-2">{b.titulo}</h5>
            <p className="text-muted mb-0">{b.texto}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Inicio;
