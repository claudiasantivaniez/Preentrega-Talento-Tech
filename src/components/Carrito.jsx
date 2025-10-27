import { useState } from 'react';
import Layout from './layout';

function ProductoList({ agregarAlCarrito }) {
  const productos = [
    { id: 1, nombre: 'Producto1', precio: 15000, imagen: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400', },
    { id: 2, nombre: 'Producto2', precio: 30000, imagen: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400', },
    { id: 3, nombre: 'Producto3', precio: 50000, imagen: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400', },
    { id: 4, nombre: 'Producto4', precio: 25000, imagen: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400', },
  ];

  const formatoPrecio = (precio) =>
    new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(precio);

  return (
    <div>
      <h2>Productos Disponibles</h2>
      <div className="productos-grid">
        {productos.map((producto) => (
          <div key={producto.id} className="producto-card">
            <img
              src={producto.imagen}
              alt={producto.nombre}
              className="producto-imagen"
            />
            <div className="producto-info">
              <h3>{producto.nombre}</h3>
              <p className="producto-precio">{formatoPrecio(producto.precio)}</p>
            </div>
            <button onClick={() => agregarAlCarrito(producto)}>
              Agregar al carrito
            </button>
          </div>
        ))}
      </div>
    </div>
  );
} export {ProductoList}


function Carrito({ carrito, vaciarCarrito }) {
  // Calcular el total de la compra
  const total = carrito.reduce((sum, item) => sum + item.precio, 0);
  const formatoPrecio = (precio) =>
    new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(precio);


  return (
    <div>
      <h2>Carrito de Compras</h2>
      {carrito.length === 0 ? ( 
        <p>El carrito está vacío</p>
      ) : ( 
        <>
            <div className="carrito-lista">
            {carrito.map((item, index) => (
              <div key={index} className="carrito-item">
                <span>{item.nombre}</span>
                <span>{formatoPrecio(item.precio)}</span>
              </div>
            ))}
          </div>
         
          {/* Muestra el total de la compra */}
          <div className="carrito-total">
            Total: {formatoPrecio(total)}
          </div>
          
          <button className="vaciar-btn" onClick={vaciarCarrito}>
            Vaciar Carrito
          </button>
        </>
      )}
    </div>
  );
} export {Carrito}

function EcommerceTotal() {
  const [carrito, setCarrito] = useState([]);
  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, producto]);
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  return ( 
    <Layout> 
        <ProductoList agregarAlCarrito={agregarAlCarrito} /> 
        <Carrito carrito={carrito} vaciarCarrito={vaciarCarrito} />
    </Layout>
  );
} export default EcommerceTotal;