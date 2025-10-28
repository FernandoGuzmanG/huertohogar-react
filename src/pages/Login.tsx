import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface LoginProps {
    onLogin: (userData: { email: string; name: string }) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [errorEmail, setErrorEmail] = useState('');
    const [errorPassword, setErrorPassword] = useState('');

    const navigate = useNavigate();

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
        } else if (value.length < 6) {
            nuevoErrorPassword = 'La contraseña debe tener al menos 6 caracteres (simulación).';
        }
        setErrorPassword(nuevoErrorPassword);
        return !nuevoErrorPassword; // Retorna true si es válido
    };

    // MANEJADOR DEL ENVÍO
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const isEmailValid = validarEmail(email);
        const isPasswordValid = validarPassword(password);

        if (isEmailValid && isPasswordValid) {
            // Simulación: Llama a la función de App.tsx y pasa los datos
            onLogin({ email, name: email.split('@')[0] || 'Usuario' });

            // 💡 Usamos navigate('/')
            navigate('/');
        } else {
            console.log('Error de validación: No se pudo iniciar sesión.');
        }
    };

    // LÓGICA PARA DESHABILITAR EL BOTÓN
    const isFormInvalid =
        !email.trim() ||
        !password.trim() ||
        !!errorEmail ||
        !!errorPassword;

    return (
        <section id="login" className="container my-5" style={{ maxWidth: '500px', paddingTop: '100px' }}>
            <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '80px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', margin: '54px 0px' }}>
                <h2>Iniciar Sesión</h2>
                <form onSubmit={handleSubmit} >

                    {/* CAMPO EMAIL */}
                    <div className="form-group mb-3">
                        <label htmlFor="login-email">Email:</label>
                        <input
                            type="email"
                            id="login-email"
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
                        <label htmlFor="login-password">Contraseña:</label>
                        <input
                            type="password"
                            id="login-password"
                            className={`form-control ${errorPassword ? 'is-invalid' : ''}`}
                            value={password}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setPassword(e.target.value);
                                // Validar solo después del primer error o si ya escribimos
                                if (errorPassword || e.target.value.length > 0) {
                                    validarPassword(e.target.value);
                                }
                            }}
                            onBlur={() => validarPassword(password)} // Validar al perder el foco
                        />
                        {/* Mensaje de error */}
                        {errorPassword && <div className="text-danger mt-1">{errorPassword}</div>}
                    </div>

                    <button
                        type="submit"
                        className="btn btn-success me-2"
                        disabled={isFormInvalid}
                    >
                        Ingresar
                    </button>
                    <button
                        type="button"
                        className="btn btn-link"
                        // 💡 Usamos navigate('/register')
                        onClick={() => navigate('/register')}
                    >
                        ¿No tienes cuenta? Regístrate
                    </button>
                </form>
            </div>
        </section>
    );
}

export default Login;
