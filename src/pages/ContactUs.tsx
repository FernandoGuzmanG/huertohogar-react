import React, { useState } from 'react';

const ContactUs: React.FC = () => {
    // 1. ESTADOS PARA LOS CAMPOS DEL FORMULARIO
    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [mensaje, setMensaje] = useState('');

    // 2. ESTADOS PARA LOS MENSAJES DE ERROR
    const [errorNombre, setErrorNombre] = useState('');
    const [errorEmail, setErrorEmail] = useState('');
    const [errorMensaje, setErrorMensaje] = useState('');

    // Función de validación del Nombre
    const validarNombreFormulario = (value: string) => {
        let nuevoErrorNombre = '';
        // !value.trim() permite validar si el campo está vacío o no
        if (!value.trim()) {
            nuevoErrorNombre = 'El nombre no puede estar vacío.';
        }
        setErrorNombre(nuevoErrorNombre);
    };

    // Función de validación del Email
    const validarEmailFormulario = (value: string) => {
        let nuevoErrorEmail = '';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Regex de validación de email
        // !value.trim() permite validar si el campo está vacío o no
        if (!value.trim()) {
            nuevoErrorEmail = 'El email es obligatorio.';
        } else if (!emailRegex.test(value)) {
            nuevoErrorEmail = 'Formato de email no válido.';
        }
        setErrorEmail(nuevoErrorEmail);
    };

    // Función de validación del Mensaje
    const validarMensajeFormulario = (value: string) => {
        let nuevoErrorMensaje = '';
        if (!value.trim()) {
            nuevoErrorMensaje = 'El mensaje no puede estar vacío.';
        } else if (value.length < 10) {
            nuevoErrorMensaje = 'El mensaje debe tener al menos 10 caracteres.';
        } else if (value.length > 300) {
            nuevoErrorMensaje = 'El mensaje no puede superar los 300 caracteres.';
        }
        setErrorMensaje(nuevoErrorMensaje);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Ejecutar validaciones al hacer submit
        validarNombreFormulario(nombre);
        validarEmailFormulario(email);
        validarMensajeFormulario(mensaje);

        // Verificar si hay errores después de la validación
        // Nota: La validación al escribir ya actualiza los estados de error,
        // pero al hacer submit se asegura que se han ejecutado al menos una vez.
        // Se debe re-evaluar los estados de error después de llamar a las funciones de validación.
        const isNameValid = nombre.trim() && !errorNombre;
        const isEmailValid = email.trim() && !errorEmail;
        const isMensajeValid = mensaje.trim() && !errorMensaje;

        if (isNameValid && isEmailValid && isMensajeValid) {
            alert(`¡Mensaje enviado! Gracias ${nombre}, pronto te contactaremos.`);

            setNombre('');
            setEmail('');
            setMensaje('');
            setErrorNombre('');
            setErrorEmail('');
            setErrorMensaje('');
        }
    };

    return (
        <section id="contacto" className="seccion-contacto" style={{ paddingTop: '130px', paddingBottom: '100px' }}>
            <div className="container">
                <h2>Contacto</h2>
                <p>¿Tienes preguntas? ¡Contáctanos!</p>

                <div className="contacto-info">
                    <div className="contacto-item">
                        <h4>📧 Email</h4>
                        <p>contacto@huertohogar.cl</p>
                    </div>
                    <div className="contacto-item">
                        <h4>📞 Teléfono</h4>
                        <p>+56 9 1234 5678</p>
                    </div>
                    <div className="contacto-item">
                        <h4>🕒 Horarios</h4>
                        <p>Lunes a Viernes: 8:00 - 18:00<br />Sábados: 9:00 - 15:00</p>
                    </div>
                </div>

                <br></br>
                <br></br>

                <div className="contacto-formulario" style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                    <h3>Envíanos un Mensaje</h3>
                    <br></br>
                    <form onSubmit={handleSubmit} className="form-contacto">

                        {/* Campo Nombre */}
                        <div className="form-group">
                            <label htmlFor="nombre">Nombre:</label>
                            <input
                                type="text"
                                id="nombre"
                                name="nombre"
                                className={`form-control ${errorNombre ? 'is-invalid' : ''}`} // Clase para indicar error
                                value={nombre}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    setNombre(e.target.value);
                                    validarNombreFormulario(e.target.value); // Validar al escribir
                                }}
                            />
                            {/* Mensaje de error */}
                            {errorNombre && <div className="text-danger mt-1">{errorNombre}</div>}
                        </div>

                        {/* Campo Correo */}
                        <div className="form-group">
                            <label htmlFor="email">Correo Electrónico:</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className={`form-control ${errorEmail ? 'is-invalid' : ''}`}
                                value={email}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    setEmail(e.target.value);
                                    validarEmailFormulario(e.target.value); // Validar al escribir
                                }}
                            />
                            {/* Mensaje de error */}
                            {errorEmail && <div className="text-danger mt-1">{errorEmail}</div>}
                        </div>

                        {/* Campo Mensaje */}
                        <div className="form-group">
                            <label htmlFor="mensaje">Mensaje:</label>
                            <textarea
                                id="mensaje"
                                name="mensaje"
                                rows={5}
                                className={`form-control ${errorMensaje ? 'is-invalid' : ''}`}
                                value={mensaje}
                                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                                    setMensaje(e.target.value);
                                    validarMensajeFormulario(e.target.value); // Validar al escribir
                                }}
                            ></textarea>
                            {/* Mensaje de error */}
                            {errorMensaje && <div className="text-danger mt-1">{errorMensaje}</div>}
                        </div>

                        {/* Botón de Envío */}
                        <button
                            type="submit"
                            className="btn btn-success mt-3"
                            // El botón se deshabilita si CUALQUIER campo está vacío O hay un mensaje de error
                            disabled={!nombre.trim() || !email.trim() || !mensaje.trim() || !!errorNombre || !!errorEmail || !!errorMensaje}
                        >
                            Enviar Mensaje
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}

export default ContactUs;
