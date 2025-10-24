import React from 'react';

function Footer() {
    
    return (
        <footer className="footer"> 
            <div className="container">
                
                <div className="row mb-4"> 
                    
                    <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                        <h4 className="footer-title"> 
                            HuertoHogar
                        </h4>
                        <p className="mb-0 text-white">
                            Conectando familias chilenas con el campo desde 2018
                        </p>
                    </div>

                    <div className="col-md-6 text-center text-md-start">
                        <h4 className="footer-title">
                            Síguenos
                        </h4>
                        <ul className="list-unstyled">
                            <li className="mb-1">
                                <a 
                                    href="/#" 
                                >
                                    📘 Facebook
                                </a>
                            </li>
                            <li className="mb-1">
                                <a 
                                    href="/#" 
                                >
                                    📷 Instagram
                                </a>
                            </li>
                            <li className="mb-1">
                                <a 
                                    href="/#" 
                                >
                                    🐦 Twitter
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <hr className="bg-white-50 opacity-25" />

                <div className="row">
                    <div className="col text-center pt-2 pb-1">
                        <p className="text-center text-white-50 small mb-0">
                            &copy; {new Date().getFullYear()} HuertoHogar. Todos los derechos reservados.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;