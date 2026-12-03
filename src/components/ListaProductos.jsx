/**
 * ListaProductos - Componente PADRE (componente de CLASE).
 *
 * Ejercicio 1:
 *  - Carga los productos por HTTP (axios) en componentDidMount.
 *  - Usa map() para renderizar un <ProductoItem /> (hijo) por cada producto.
 *  - Comunicación PADRE -> HIJO: envía cada producto por props.
 *  - Comunicación HIJO -> PADRE: el hijo llama a this.props.onAgregar(producto),
 *    que ejecuta manejarAgregar() aquí; este a su vez avisa a App
 *    (onAgregarAlCarrito) que actualiza el carrito con this.setState.
 *  - Maneja eventos de búsqueda y filtro (onChange).
 */
import React, { Component } from 'react';
import ProductoItem from './ProductoItem';
import Cargando from './Cargando';
import { obtenerProductos } from '../services/productosService';

class ListaProductos extends Component {
  constructor(props) {
    super(props);
    this.state = {
      productos: [],
      cargando: true,
      error: null,
      busqueda: '',
      categoria: 'Todas',
      ultimoAgregado: null // para mostrar el aviso "agregado al carrito"
    };
    this.temporizador = null;
  }

  async componentDidMount() {
    try {
      const productos = await obtenerProductos();
      this.setState({ productos, cargando: false });
    } catch (e) {
      console.error(e);
      this.setState({ error: 'No se pudieron cargar los productos.', cargando: false });
    }
  }

  componentWillUnmount() {
    // Limpieza: evita que el temporizador actualice un componente desmontado
    clearTimeout(this.temporizador);
  }

  // Callback que recibe el HIJO (comunicación hijo -> padre)
  manejarAgregar = (producto) => {
    this.props.onAgregarAlCarrito(producto); // sube el dato hasta App
    this.setState({ ultimoAgregado: producto.nombre });

    clearTimeout(this.temporizador);
    this.temporizador = setTimeout(() => this.setState({ ultimoAgregado: null }), 2500);
  };

  manejarBusqueda = (evento) => {
    this.setState({ busqueda: evento.target.value });
  };

  manejarCategoria = (evento) => {
    this.setState({ categoria: evento.target.value });
  };

  // Devuelve cuántas unidades de un producto hay en el carrito
  cantidadEnCarrito = (id) => {
    const item = (this.props.carrito || []).find((i) => i.id === id);
    return item ? item.cantidad : 0;
  };

  render() {
    const { productos, cargando, error, busqueda, categoria, ultimoAgregado } = this.state;

    if (cargando) return <Cargando texto="Cargando productos..." />;
    if (error) return <div className="alert alert-danger">{error}</div>;

    const categorias = ['Todas', ...new Set(productos.map((p) => p.categoria))];
    const texto = busqueda.trim().toLowerCase();

    const filtrados = productos.filter(
      (p) =>
        (categoria === 'Todas' || p.categoria === categoria) &&
        p.nombre.toLowerCase().includes(texto)
    );

    return (
      <section>
        {/* Filtros */}
        <div className="row g-2 mb-3">
          <div className="col-md-8">
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-search"></i></span>
              <input
                type="search"
                className="form-control"
                placeholder="Buscar producto..."
                value={busqueda}
                onChange={this.manejarBusqueda}
                aria-label="Buscar producto"
              />
            </div>
          </div>
          <div className="col-md-4">
            <select
              className="form-select"
              value={categoria}
              onChange={this.manejarCategoria}
              aria-label="Filtrar por categoría"
            >
              {categorias.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        {ultimoAgregado && (
          <div className="alert alert-success py-2 aviso-flotante" role="status">
            <i className="bi bi-check-circle me-2"></i>
            <strong>{ultimoAgregado}</strong> se agregó al carrito
          </div>
        )}

        {filtrados.length === 0 ? (
          <p className="text-muted">No hay productos que coincidan con la búsqueda.</p>
        ) : (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-3 g-4">
            {/* map(): un componente hijo por cada producto */}
            {filtrados.map((producto) => (
              <div className="col" key={producto.id}>
                <ProductoItem
                  producto={producto}
                  enCarrito={this.cantidadEnCarrito(producto.id)}
                  onAgregar={this.manejarAgregar}
                />
              </div>
            ))}
          </div>
        )}
      </section>
    );
  }
}

export default ListaProductos;
