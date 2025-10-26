import React from 'react';

interface Location {
    name: string;
    src: string;
}

const LOCATIONS: Location[] = [
    { name: '📍 Santiago', src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3330.360506509817!2d-70.6483!3d-33.4569!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662c59f9519c3bb%3A0xbbb!2sSantiago%2C%20Chile!5e0!3m2!1ses!2scl!4v1695699999999' },
    { name: '📍 Puerto Montt', src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3346.444067640844!2d-72.942!3d-41.4717!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9617375edcd9b9b9%3A0xbbb!2sPuerto%20Montt%2C%20Chile!5e0!3m2!1ses!2scl!4v1695700000000' },
    { name: '📍 Villarrica', src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3349.3944289518!2d-72.226!3d-39.285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9614f12a1c6d63c3%3A0xbbb!2sVillarrica%2C%20Chile!5e0!3m2!1ses!2scl!4v1695700100000' },
    { name: '📍 Nacimiento', src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3340.365163195598!2d-72.674!3d-37.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x966b65f6c6f7a77d%3A0xbbb!2sNacimiento%2C%20Chile!5e0!3m2!1ses!2scl!4v1695700200000' },
    { name: '📍 Viña del Mar', src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3332.065490743021!2d-71.552!3d-33.024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9689de23ad1d5b6d%3A0xbbb!2sVi%C3%B1a%20del%20Mar%2C%20Chile!5e0!3m2!1ses!2scl!4v1695700300000' },
    { name: '📍 Valparaíso', src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3331.76042345609!2d-71.612!3d-33.0472!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9689e12f234ba3f5%3A0xbbb!2sValpara%C3%ADso%2C%20Chile!5e0!3m2!1ses!2scl!4v1695700400000' },
    { name: '📍 Concepción', src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3339.30211159354!2d-73.0498!3d-36.827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9669b5ddfbd85f67%3A0xbbb!2sConcepci%C3%B3n%2C%20Chile!5e0!3m2!1ses!2scl!4v1695700500000' },
];


const AboutUs: React.FC = () => {
    return (
        <section id="nosotros" className="seccion-nosotros" style={{ paddingTop: '130px', paddingBottom: '100px' }}>
            <div className="container">
                <h2>Sobre Nosotros</h2>

                {/* Video */}
                <div className="video-sobre-nosotros">
                    <iframe
                        width="100%"
                        height="400"
                        src="https://www.youtube.com/embed/7Xoc9XtDg1w"
                        title="Video HuertoHogar"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    >
                    </iframe>
                </div>

                <div className="sobre-nosotros-contenido">
                    <div className="mision-vision">
                        <div className="mision">
                            <h3>Nuestra Misión</h3>
                            <p>Proporcionar productos frescos y de calidad directamente desde el campo hasta la puerta
                                de nuestros clientes, garantizando la frescura y el sabor en cada entrega. Nos
                                comprometemos a fomentar una conexión más cercana entre los consumidores y los
                                agricultores locales.</p>
                        </div>
                        <div className="vision">
                            <h3>Nuestra Visión</h3>
                            <p>Ser la tienda online líder en la distribución de productos frescos y naturales en Chile,
                                reconocida por nuestra calidad excepcional, servicio al cliente y compromiso con la
                                sostenibilidad.</p>
                        </div>
                    </div>

                    <div className="ubicaciones">
                        <h3>Nuestras Ubicaciones</h3>
                        <p>Con más de 6 años de experiencia, operamos en más de 9 puntos a lo largo del país:</p>

                        <div className="ubicaciones-grid">
                            {LOCATIONS.map((location, index) => (
                                <div className="ubicaciones-item" key={index}>
                                    {location.name}
                                    <iframe
                                        // Usamos la prop key de React para ayudar a la renderización
                                        key={index}
                                        src={location.src}
                                        width="100%"
                                        height="200"
                                        style={{ borderRadius: '20px', borderWidth: '0px', marginTop: '10px' }}
                                        allowFullScreen
                                        loading="lazy"
                                        // Añadimos un título para accesibilidad (buena práctica de React/HTML)
                                        title={`Mapa de ubicación en ${location.name.replace('📍 ', '')}`}
                                    >
                                    </iframe>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="seccion-impacto">
                    <h3>Nuestro Impacto</h3>
                    <div className="impacto-grid">
                        <div className="impacto-item">
                            <h4>🌱 Sostenibilidad</h4>
                            <p>Apoyamos prácticas agrícolas sostenibles y reducimos la huella de carbono comprando
                                productos locales.</p>
                        </div>
                        <div className="impacto-item">
                            <h4>🤝 Comunidad</h4>
                            <p>Cada compra apoya directamente a las comunidades locales y a los agricultores de Chile.
                            </p>
                        </div>
                        <div className="impacto-item">
                            <h4>🥬 Calidad</h4>
                            <p>Productos frescos cosechados en el punto óptimo de madurez para garantizar sabor y
                                nutrición.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AboutUs;
