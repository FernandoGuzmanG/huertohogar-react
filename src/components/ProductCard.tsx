import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../App';
 // Importar el tipo Product de App.tsx

interface ProductCardProps {
    producto: Product;
    index: number;
    onAddToCart: (product: Product) => void; // Acepta solo el producto, ya que la cantidad es 1 por defecto en App.tsx
}

const ProductCard: React.FC<ProductCardProps> = ({ producto, index, onAddToCart }) => {

    const handleAddToCart = () => {
        onAddToCart(producto);
    };

    // Asegurarse de que producto.precio es un número antes de llamar a toLocaleString
    const formattedPrice = typeof producto.precio === 'number' ? producto.precio.toLocaleString('es-CL') : 'N/A';

    const animationStyle: React.CSSProperties = {
        animationDelay: `${index * 0.1}s`,
    };

    return (
        <div
            className="tarjeta-producto"
            data-categoria={producto.categoria}
            data-nombre={producto.nombre.toLowerCase()}
            style={animationStyle}
        >
            <img
                src={producto.imagen}
                alt={producto.nombre}
                className="imagen-producto"
                loading="lazy"
            />
            <div className="categoria">{producto.categoriaNombre}</div>
            <h3>{producto.nombre}</h3>
            <div className="precio">
                ${formattedPrice} CLP por {producto.unidad}
            </div>
            <div className="stock">
                Stock: {producto.stock} {producto.unidad}s disponibles
            </div>
            <div className="descripcion">{producto.descripcion}</div>
            <div className="acciones-producto">
                <button
                    className="agregar-carrito"
                    onClick={handleAddToCart}
                >
                    Agregar al Carrito
                </button>
                <Link to={`/producto/${producto.id}`} className="ver-detalles">
                Ver Detalles
                </Link>
            </div>
        </div>
    );
}

export default ProductCard;
