import React from 'react'

const Footer: React.FC = () => {
    const preventNavigation = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
    };

    return (
        <footer>
            <div className="contenedor">
                <div className="contenido-footer">
                    <div className="seccion-footer">
                        <h4>HuertoHogar</h4>
                        <p>Conectando familias chilenas con el campo desde 2018</p>
                    </div>
                    <div className="seccion-footer">
                        <h4>Síguenos</h4>
                        <div className="redes-sociales">
                            <ul>
                                <li><a href="/#" onClick={preventNavigation}>📘 Facebook</a></li>
                                <li><a href="/#" onClick={preventNavigation}>📷 Instagram</a></li>
                                <li><a href="/#" onClick={preventNavigation}>🐦 Twitter</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2024 HuertoHogar. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
