import React from 'react';
import { Link } from 'react-router-dom';
import type { User } from '../App'; // Importar el tipo User de App.tsx

interface HeaderProps {
    user: User | null;
    cartCount: number;
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, cartCount, onLogout }) => {

    return (
        <header>
            <nav className="navbar navbar-expand-lg navbar-dark fixed-top" style={{ backgroundColor: '#2E8B57' }}>
                <div className="container-fluid">
                    <Link
                        className="navbar-brand"
                        to="/"
                        style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', fontWeight: 700 }}
                    >
                        HuertoHogar
                    </Link>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                        aria-controls="navbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarNav">

                        <ul className="navbar-nav me-auto">
                            <li className="nav-item">
                                <Link className="nav-link" to="/">Inicio</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/productos">Productos</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/nosotros">Nosotros</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/contacto">Contacto</Link>
                            </li>
                        </ul>

                        <ul className="navbar-nav">

                            <li className="nav-item order-lg-last">
                                <Link className="nav-link" to="/cart">
                                    🛒 Carrito (<span id="contador-carrito">{cartCount}</span>)
                                </Link>
                            </li>

                            {user && user.isLoggedIn ? (
                                <>
                                    <li className="nav-item">
                                        <span className="nav-link" style={{ color: 'white', cursor: 'default' }}>
                                            Hola, **{user.name}**!
                                        </span>
                                    </li>
                                    <li className="nav-item">
                                        <Link
                                            className="btn btn-warning me-2"
                                            to="/profile"
                                            style={{ backgroundColor: '#FFD700', color: '#000', fontWeight: 'bold' }}
                                        >
                                            Editar Perfil
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <button
                                            className="btn btn-warning me-2"
                                            style={{ backgroundColor: '#FFD700', color: '#000', fontWeight: 'bold' }}
                                            onClick={onLogout}
                                        >
                                            Cerrar Sesión
                                        </button>
                                    </li>
                                </>
                            ) : (
                                // USUARIO NO LOGGEADO
                                <>
                                    <li className="nav-item">
                                        <Link
                                            className="btn btn-warning me-2"
                                            to="/login"
                                            style={{ backgroundColor: '#FFD700', color: '#000', fontWeight: 'bold' }}
                                        >
                                            Iniciar Sesión
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link
                                            className="btn btn-warning me-2"
                                            to="/register"
                                            style={{ backgroundColor: '#FFD700', color: '#000', fontWeight: 'bold' }}
                                        >
                                            Registrarse
                                        </Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}

export default Header;
