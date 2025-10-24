import React from 'react';

interface UserState {
    isLoggedIn: boolean;
    name: string;
}


function Header() { 
    const simulatedUser: UserState = {
        isLoggedIn: false, 
        name: "Juan Pérez"
    };
    const simulatedCartCount: number = 0;

    const handleLogout = () => {
        console.log("Cerrar sesión");
    };

    return (
        <header>
            <nav className="navbar navbar-expand-lg navbar-dark fixed-top bg-verde">
                <div className="container-fluid">
                    <a 
                        className="navbar-brand" 
                        href="/#" 
                    >
                        HuertoHogar
                    </a>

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
                                <a className="nav-link" href="/#">Inicio</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="/#productos">Productos</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="/#nosotros">Nosotros</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="/#contacto">Contacto</a>
                            </li>
                        </ul>

                        <ul className="navbar-nav">

                            <li className="nav-item order-lg-last">
                                {/* Carrito */}
                                <a className="nav-link" href="/#cart"> 
                                    🛒 Carrito (<span id="contador-carrito">{simulatedCartCount}</span>)
                                </a>
                            </li>

                            {simulatedUser.isLoggedIn ? (
                                <>
                                    <li className="nav-item">
                                        <span className="nav-link" style={{ color: 'white', cursor: 'default' }}>
                                            Hola, **{simulatedUser.name}**!
                                        </span>
                                    </li>
                                    <li className="nav-item">
                                        <a
                                            className="btn btn-warning me-2"
                                            href="/#profile" 
                                        >
                                            Editar Perfil
                                        </a>
                                    </li>
                                    <li className="nav-item">
                                        <button
                                            className="btn btn-warning"
                                            onClick={handleLogout}
                                        >
                                            Cerrar Sesión
                                        </button>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li className="nav-item">
                                        <a
                                            className="btn btn-warning me-2"
                                            href="/#login"
                                        >
                                            Iniciar Sesión
                                        </a>
                                    </li>
                                    <li className="nav-item">
                                        <a
                                            className="btn btn-warning"
                                            href="/#register"
                                        >
                                            Registrarse
                                        </a>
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
