import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface RegisterProps {
    onRegister: (userData: { name: string; email: string }) => void;
}

const Register: React.FC<RegisterProps> = ({ onRegister }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    // 1. ESTADOS PARA LOS MENSAJES DE ERROR
    const [errorName, setErrorName] = useState('');
    const [errorEmail, setErrorEmail] = useState('');
    const [errorPassword, setErrorPassword] = useState('');

    // 2. FUNCIONES DE VALIDACIÓN

    // Validación de Nombre
    const validarName = (value: string): boolean => {
        let nuevoErrorName = '';
        if (!value.trim()) {
            nuevoErrorName = 'El nombre es obligatorio.';
        }
        setErrorName(nuevoErrorName);
        return !nuevoErrorName;
    };

    // Validación de Email
    const validarEmail = (value: string): boolean => {
        let nuevoErrorEmail = '';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!value.trim()) {
            nuevoErrorEmail = 'El email es obligatorio.';
        } else if (!emailRegex.test(value)) {
            nuevoErrorEmail = 'Formato de email no válido.';
        }
        setErrorEmail(nuevoErrorEmail);
        return !nuevoErrorEmail;
    };

    // Validación de Contraseña
    const validarPassword = (value: string): boolean => {
        let nuevoErrorPassword = '';

        if (!value) {
            nuevoErrorPassword = 'La contraseña es obligatoria.';
        } else if (value.length < 8) {
            nuevoErrorPassword = 'La contraseña debe tener al menos 8 caracteres.';
        }

        setErrorPassword(nuevoErrorPassword);
        return !nuevoErrorPassword;
    };

    // 3. MANEJADOR DEL ENVÍO
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Ejecutar todas las validaciones antes de intentar registrar
        const isNameValid = validarName(name);
        const isEmailValid = validarEmail(email);
        const isPasswordValid = validarPassword(password);

        // Si todas las validaciones pasan
        if (isNameValid && isEmailValid && isPasswordValid) {
            // Simulación: Llama a la función de App.tsx
            onRegister({ name, email });
            // 💡 Redirigimos a la ruta principal
            navigate('/');
        }
    };

    // 4. LÓGICA PARA DESHABILITAR EL BOTÓN
    const isFormInvalid =
        !name.trim() ||
        !email.trim() ||
        !password.trim() ||
        !!errorName ||
        !!errorEmail ||
        !!errorPassword;

    return (
        <section id="register" className="container my-5" style={{ maxWidth: '500px', paddingTop: '100px' }}>
            <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '80px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', margin: '54px 0px' }}>
                <h2>Registrarse</h2>
                <form onSubmit={handleSubmit}>

                    <div className="form-group mb-3">
                        <label htmlFor="register-name">Nombre Completo:</label>
                        <input
                            type="text"
                            id="register-name"
                            className={`form-control ${errorName ? 'is-invalid' : ''}`}
                            value={name}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setName(e.target.value);
                                validarName(e.target.value); // Validar al escribir
                            }}
                            onBlur={() => validarName(name)} // Validar al perder el foco
                        />
                        {/* Mensaje de error */}
                        {errorName && <div className="text-danger mt-1">{errorName}</div>}
                    </div>

                    {/* CAMPO EMAIL */}
                    <div className="form-group mb-3">
                        <label htmlFor="register-email">Email:</label>
                        <input
                            type="email"
                            id="register-email"
                            className={`form-control ${errorEmail ? 'is-invalid' : ''}`}
                            value={email}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setEmail(e.target.value);
                                validarEmail(e.target.value); // Validar al escribir
                            }}
                            onBlur={() => validarEmail(email)} // Validar al perder el foco
                        />
                        {/* Mensaje de error */}
                        {errorEmail && <div className="text-danger mt-1">{errorEmail}</div>}
                    </div>

                    {/* CAMPO CONTRASEÑA */}
                    <div className="form-group mb-3">
                        <label htmlFor="register-password">Contraseña:</label>
                        <input
                            type="password"
                            id="register-password"
                            className={`form-control ${errorPassword ? 'is-invalid' : ''}`}
                            value={password}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setPassword(e.target.value);
                                // Validar solo si ya se ha escrito algo o hay un error previo
                                if (errorPassword || e.target.value.length > 0) {
                                    validarPassword(e.target.value);
                                }
                            }}
                            onBlur={() => validarPassword(password)} // Validar al perder el foco
                        />
                        {/* Mensaje de error */}
                        {errorPassword && <div className="text-danger mt-1">{errorPassword}</div>}
                    </div>

                    {/* BOTONES */}
                    <button
                        type="submit"
                        className="btn btn-success me-2"
                        disabled={isFormInvalid} // Deshabilitar si el formulario no es válido
                    >
                        Registrarme
                    </button>
                    <button
                        type="button"
                        className="btn btn-link"
                        // 💡 Redirigimos a la ruta de login
                        onClick={() => navigate('/login')}
                    >
                        ¿Ya tienes cuenta? Inicia Sesión
                    </button>
                </form>
            </div>
        </section>
    );
}

export default Register;
