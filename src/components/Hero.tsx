import React from 'react';

const Hero: React.FC = () => {

    const handleScrollToProducts = () => {
        const productSection = document.getElementById('productos');
        if (productSection) {
            productSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    return (
        <div>
            <section id="inicio" className="seccion-hero">
                <div className="contenido-hero">
                    <h2>¡Descubre la frescura del campo con HuertoHogar!</h2>
                    <p>Conéctate con la naturaleza y lleva lo mejor del campo a tu mesa.</p>
                    <p className="subtitulo-principal">¡Únete a nosotros y disfruta de productos frescos y saludables, directo a tu hogar!</p>

                    <button
                        className="boton-accion"
                        onClick={handleScrollToProducts}
                    >
                        Ver Productos
                    </button>
                </div>
            </section>
        </div>
    )
}

export default Hero;
