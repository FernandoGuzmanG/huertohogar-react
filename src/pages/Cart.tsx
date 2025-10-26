import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { CartItem } from '../App';

interface CartProps {
    cartItems: CartItem[];
    onUpdateItem: (productId: string | number, newQuantity: number) => void;
    onClearCart: () => void;
}

const Cart: React.FC<CartProps> = ({ cartItems, onUpdateItem, onClearCart }) => {

    const navigate = useNavigate();

    const handleChangeQuantity = (productId: string | number, change: number) => {
        const item = cartItems.find(i => i.id === productId);
        if (item) {
            onUpdateItem(productId, item.cantidad + change);
        }
    };

    const handleRemoveItem = (productId: string | number) => {
        const confirmation = window.confirm("¿Estás seguro que quieres eliminar este producto del carrito?");
        if (confirmation) {
            onUpdateItem(productId, 0);
        }
    };

    const subtotal = cartItems.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    const shipping = subtotal > 0 ? 3500 : 0;
    const total = subtotal + shipping;

    const formattedPrice = (price: number): string => price.toLocaleString('es-CL');

    const handleCheckout = () => {
        navigate('/checkout');
    };

    return (
        <main className="container py-5" style={{ minHeight: '80vh', marginTop: '70px' }}>
            <h1 className="mb-4" style={{ color: '#2E8B57' }}>🛒 Tu Carrito de Compras</h1>
            <hr />

            {cartItems.length === 0 ? (
                <div className="text-center p-5 border rounded" style={{ backgroundColor: '#f9f9f9' }}>
                    <p className="lead">Tu carrito está vacío. ¡Es hora de llenarlo con productos frescos!</p>
                    <Link to="/" className="btn btn-lg" style={{ backgroundColor: '#FFD700', color: '#000', fontWeight: 'bold' }}>
                        Ir a la tienda
                    </Link>
                </div>
            ) : (
                <div className="row">
                    <div className="col-lg-8">
                        <div className="card shadow-sm">
                            <ul className="list-group list-group-flush">
                                {cartItems.map(item => (
                                    <li key={item.id} className="list-group-item d-flex align-items-center py-3">
                                        <img
                                            src={item.imagen}
                                            alt={item.nombre}
                                            style={{ width: '80px', height: '80px', objectFit: 'cover', marginRight: '15px', borderRadius: '5px' }}
                                        />
                                        <div className="flex-grow-1">
                                            <h5 className="mb-1">{item.nombre}</h5>
                                            <p className="text-muted mb-1">Precio x {item.unidad}: ${formattedPrice(item.precio)} CLP</p>
                                            <div className="d-flex align-items-center mt-2">
                                                <button
                                                    className="btn btn-sm btn-outline-secondary me-2"
                                                    onClick={() => handleChangeQuantity(item.id, -1)}
                                                    disabled={item.cantidad <= 1}
                                                >
                                                    -
                                                </button>
                                                <span className="fw-bold me-2">{item.cantidad}</span>
                                                <button
                                                    className="btn btn-sm btn-outline-secondary"
                                                    onClick={() => handleChangeQuantity(item.id, 1)}
                                                    disabled={item.cantidad >= item.stock}
                                                >
                                                    +
                                                </button>
                                                <small className="ms-3 text-danger" style={{ fontSize: '0.8rem' }}>
                                                    {item.cantidad >= item.stock ? `(Máx. ${item.stock})` : ''}
                                                </small>
                                            </div>
                                        </div>
                                        <div className="text-end">
                                            <h5 className="mb-1 fw-bold">${formattedPrice(item.precio * item.cantidad)} CLP</h5>
                                            <button
                                                className="btn btn-sm btn-danger mt-2"
                                                onClick={() => handleRemoveItem(item.id)}
                                            >
                                                Eliminar
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                            <div className="card-footer text-end">
                                <button
                                    className="btn btn-sm btn-outline-danger"
                                    onClick={() => {
                                        if (window.confirm("¿Estás seguro que quieres vaciar todo el carrito?")) {
                                            onClearCart();
                                        }
                                    }}
                                >
                                    Vaciar Carrito
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-4 mt-4 mt-lg-0">
                        <div className="card bg-light shadow-sm">
                            <div className="card-header bg-success text-white">
                                <h4 className="mb-0">Resumen del Pedido</h4>
                            </div>
                            <div className="card-body">
                                <div className="d-flex justify-content-between mb-2">
                                    <span>Subtotal:</span>
                                    <span>${formattedPrice(subtotal)} CLP</span>
                                </div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span>Envío:</span>
                                    <span>${formattedPrice(shipping)} CLP</span>
                                </div>
                                <hr />
                                <div className="d-flex justify-content-between fw-bold fs-5 text-success">
                                    <span>Total:</span>
                                    <span>${formattedPrice(total)} CLP</span>
                                </div>
                                <hr />
                                <button
                                    type="button"
                                    className="btn btn-lg w-100"
                                    style={{ backgroundColor: '#2E8B57', color: 'white', fontWeight: 'bold' }}
                                    onClick={handleCheckout}
                                >
                                    Proceder al Pago
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}

export default Cart;
