import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ALL_PRODUCTS } from '../components/ProductsData';
import type { Product } from '../App';

interface DetallesProductoProps {
    onAddToCart: (product: Product, quantity: number) => void;
}

const DetallesProducto: React.FC<DetallesProductoProps> = ({ onAddToCart }) => {
    // El id de useParams es siempre string o undefined.
    const { id } = useParams<{ id: string }>();

    // 1. Encontrar el producto
    // La búsqueda debe ser compatible con el tipo de id (string)
    const producto = ALL_PRODUCTS.find(p => p.id.toString() === id);

    // 2. Definir el estado de la cantidad
    const [quantity, setQuantity] = useState<number>(1);

    if (!producto) {
        return (
            <main className="container py-5" style={{ minHeight: '80vh', marginTop: '70px', textAlign: 'center' }}>
                <h1 className="text-danger">Producto no encontrado (404)</h1>
                <p className="lead">El producto con ID "{id}" no existe en nuestro inventario.</p>
                <Link to="/" className="btn btn-primary mt-3">Volver al inicio</Link>
            </main>
        );
    }

    const formattedPrice = producto.precio.toLocaleString('es-CL');

    const handleAdd = () => {
        onAddToCart(producto, quantity);
    };

    const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let val = parseInt(e.target.value);
        // Asegurar que la cantidad esté dentro de 1 y stock
        if (isNaN(val) || val < 1) val = 1;
        if (val > producto.stock) val = producto.stock;
        setQuantity(val);
    };

    return (
        <main className="container py-5" style={{ minHeight: '80vh', marginTop: '70px' }}>
            <Link to="/" className="btn btn-sm btn-outline-secondary mb-4">
                ← Volver a la Tienda
            </Link>

            <div className="row">
                {/* Columna de la Imagen */}
                <div className="col-md-6">
                    <img
                        src={producto.imagen}
                        alt={producto.nombre}
                        className="img-fluid rounded shadow"
                        style={{ maxHeight: '500px', objectFit: 'cover', width: '100%' }}
                    />
                </div>

                {/* Columna de la Información */}
                <div className="col-md-6">
                    <span className="badge bg-success mb-2">{producto.categoriaNombre}</span>
                    <h1 className="display-4" style={{ color: '#2E8B57' }}>{producto.nombre}</h1>
                    <p className="lead">{producto.descripcion}</p>

                    <h2 className="text-danger my-4">
                        ${formattedPrice} CLP <small className="text-muted fs-5">por {producto.unidad}</small>
                    </h2>

                    <hr />

                    <div className="mb-3">
                        <p><strong>Stock disponible:</strong> {producto.stock} {producto.unidad}s</p>
                        <p><strong>Origen:</strong> {producto.origen}</p>
                    </div>

                    <div className="d-flex align-items-center mb-4">
                        <label htmlFor="quantity-input" className="me-3">Cantidad:</label>
                        <input
                            id="quantity-input"
                            type="number"
                            min="1"
                            max={producto.stock}
                            value={quantity}
                            onChange={handleQuantityChange}
                            className="form-control me-3"
                            style={{ width: '80px' }}
                            disabled={producto.stock === 0}
                        />

                        <button
                            className="btn btn-lg"
                            style={{ backgroundColor: '#FFD700', color: '#000', fontWeight: 'bold' }}
                            onClick={handleAdd}
                            disabled={producto.stock === 0 || quantity <= 0}
                        >
                            {producto.stock > 0 ? `Agregar ${quantity} al Carrito` : 'Agotado'}
                        </button>
                    </div>

                </div>
            </div>

            {/* Opcional: Sección de detalles adicionales */}
            <div className="mt-5 p-4 border rounded" style={{backgroundColor: '#f8f8f8'}}>
                <h3>Detalles Adicionales</h3>
                <p>Este producto proviene directamente de {producto.origen}, asegurando la máxima frescura y calidad.</p>
            </div>
        </main>
    );
}

export default DetallesProducto;
