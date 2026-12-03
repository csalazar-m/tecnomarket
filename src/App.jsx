/**
 * App - Componente raíz (componente de CLASE).
 *
 * Responsabilidades:
 *  - Mantener el estado global: carrito y usuario autenticado.
 *  - Actualizar el carrito con this.setState({}).
 *  - Usar métodos del ciclo de vida:
 *      componentDidMount    -> recupera el carrito guardado y escucha la sesión
 *      componentDidUpdate   -> guarda el carrito en localStorage cuando cambia
 *      componentWillUnmount -> se desuscribe del listener de Firebase Auth
 *  - Definir las rutas de la aplicación (react-router con y sin params).
 */
import React, { Component } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import RutaProtegida from './components/RutaProtegida';

import Inicio from './pages/Inicio';
import Productos from './pages/Productos';
import DetalleProducto from './pages/DetalleProducto';
import CarritoPagina from './pages/CarritoPagina';
import Pedido from './pages/Pedido';
import Login from './pages/Login';
import Perfil from './pages/Perfil';
import NoEncontrada from './pages/NoEncontrada';

import { escucharSesion, cerrarSesion } from './services/authService';

const CLAVE_CARRITO = 'tecnomarket_carrito';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      carrito: [],          // [{ id, nombre, precio, imagen, stock, cantidad }]
      usuario: null,        // usuario de Firebase Auth
      cargandoSesion: true  // true mientras Firebase responde
    };
    this.desuscribirSesion = null;
  }

  // ---------- Ciclo de vida ----------

  componentDidMount() {
    // 1) Recuperar el carrito guardado
    try {
      const guardado = JSON.parse(localStorage.getItem(CLAVE_CARRITO));
      if (Array.isArray(guardado)) this.setState({ carrito: guardado });
    } catch {
      /* si hay datos corruptos se ignora */
    }

    // 2) Escuchar cambios de sesión de Firebase Auth
    this.desuscribirSesion = escucharSesion((usuario) => {
      this.setState({ usuario, cargandoSesion: false });
    });
  }

  componentDidUpdate(prevProps, prevState) {
    // Solo se guarda si el carrito realmente cambió
    if (prevState.carrito !== this.state.carrito) {
      localStorage.setItem(CLAVE_CARRITO, JSON.stringify(this.state.carrito));
    }
  }

  componentWillUnmount() {
    if (this.desuscribirSesion) this.desuscribirSesion();
  }

  // ---------- Métodos del carrito (se pasan como callbacks a los hijos) ----------

  agregarAlCarrito = (producto) => {
    this.setState((prev) => {
      const existe = prev.carrito.find((item) => item.id === producto.id);
      if (existe) {
        // No se permite superar el stock disponible
        if (existe.cantidad >= producto.stock) return null;
        return {
          carrito: prev.carrito.map((item) =>
            item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
          )
        };
      }
      return { carrito: [...prev.carrito, { ...producto, cantidad: 1 }] };
    });
  };

  cambiarCantidad = (id, delta) => {
    this.setState((prev) => ({
      carrito: prev.carrito
        .map((item) =>
          item.id === id
            ? { ...item, cantidad: Math.min(item.cantidad + delta, item.stock) }
            : item
        )
        .filter((item) => item.cantidad > 0)
    }));
  };

  quitarDelCarrito = (id) => {
    this.setState((prev) => ({
      carrito: prev.carrito.filter((item) => item.id !== id)
    }));
  };

  vaciarCarrito = () => {
    this.setState({ carrito: [] });
  };

  manejarCerrarSesion = async () => {
    await cerrarSesion();
  };

  // ---------- Render ----------

  render() {
    const { carrito, usuario, cargandoSesion } = this.state;
    const cantidadTotal = carrito.reduce((suma, item) => suma + item.cantidad, 0);

    // Props comunes del carrito que reciben varias páginas
    const propsCarrito = {
      carrito,
      onCambiarCantidad: this.cambiarCantidad,
      onQuitar: this.quitarDelCarrito,
      onVaciar: this.vaciarCarrito
    };

    return (
      <div className="d-flex flex-column min-vh-100">
        <Navbar
          cantidadCarrito={cantidadTotal}
          usuario={usuario}
          onCerrarSesion={this.manejarCerrarSesion}
        />

        <main className="flex-grow-1 py-4">
          <Routes>
            {/* Rutas SIN parámetros */}
            <Route path="/" element={<Inicio />} />
            <Route
              path="/productos"
              element={<Productos onAgregarAlCarrito={this.agregarAlCarrito} {...propsCarrito} />}
            />
            {/* Ruta CON parámetro :id */}
            <Route
              path="/productos/:id"
              element={<DetalleProducto onAgregarAlCarrito={this.agregarAlCarrito} />}
            />
            <Route path="/carrito" element={<CarritoPagina {...propsCarrito} />} />
            <Route path="/login" element={<Login usuario={usuario} />} />

            {/* Rutas protegidas: requieren sesión iniciada */}
            <Route
              path="/pedido"
              element={
                <RutaProtegida usuario={usuario} cargando={cargandoSesion}>
                  <Pedido usuario={usuario} carrito={carrito} onPedidoEnviado={this.vaciarCarrito} />
                </RutaProtegida>
              }
            />
            <Route
              path="/perfil"
              element={
                <RutaProtegida usuario={usuario} cargando={cargandoSesion}>
                  <Perfil usuario={usuario} />
                </RutaProtegida>
              }
            />

            <Route path="*" element={<NoEncontrada />} />
          </Routes>
        </main>

        <Footer />
      </div>
    );
  }
}

export default App;
