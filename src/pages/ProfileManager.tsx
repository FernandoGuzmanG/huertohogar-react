import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { User } from '../App';

interface ProfileManagerProps {
    user: User;
    onUpdateProfile: (updatedData: Partial<User>) => void;
}

const ProfileManager: React.FC<ProfileManagerProps> = ({ user, onUpdateProfile }) => {
    const navigate = useNavigate();

    // Usamos estados locales para editar la información
    const [name, setName] = useState(user.name || '');
    const [bio, setBio] = useState(user.bio || '');
    const [address, setAddress] = useState(user.address || '');

    // ESTADOS PARA MENSAJES DE ERROR Y ÉXITO
    const [errorName, setErrorName] = useState('');
    const [errorBio, setErrorBio] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    // FUNCIONES DE VALIDACIÓN

    // Validación de Nombre
    const validarName = (value: string): boolean => {
        let nuevoErrorName = '';
        if (!value.trim()) {
            nuevoErrorName = 'El nombre visible es obligatorio.';
        } else if (value.length < 3) {
            nuevoErrorName = 'El nombre debe tener al menos 3 caracteres.';
        }
        setErrorName(nuevoErrorName);
        return !nuevoErrorName;
    };

    // Validación de Biografía
    const validarBio = (value: string): boolean => {
        let nuevoErrorBio = '';
        if (value.length > 200) {
            nuevoErrorBio = `La biografía no puede superar los 200 caracteres. (Actual: ${value.length})`;
        }
        setErrorBio(nuevoErrorBio);
        return !nuevoErrorBio;
    };


    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSuccessMessage(''); // Limpiar mensaje de éxito previo

        // Ejecutar validaciones
        const isNameValid = validarName(name);
        const isBioValid = validarBio(bio);
        // La dirección no tiene validación estricta aparte de ser un string

        // Si las validaciones críticas pasan
        if (isNameValid && isBioValid) {
            // Llama a la función de actualización del estado global en App.tsx
            onUpdateProfile({ name, bio, address });
            setSuccessMessage('Perfil actualizado con éxito. Redirigiendo...');

            // Redirige al inicio (ruta '/') después de un pequeño retraso
            setTimeout(() => navigate('/'), 1500); // 👈 Usamos navigate('/')
        } else {
            console.log('Error de validación: No se pudo guardar el perfil.');
            // Forzar re-validación de todos los campos al intentar enviar
            validarName(name);
            validarBio(bio);
        }
    };

    // LÓGICA PARA DESHABILITAR EL BOTÓN
    const isFormInvalid =
        !name.trim() ||
        !!errorName ||
        !!errorBio;

    // Si el usuario no está cargado aún (por si acaso), no renderizar nada
    if (!user) return null;

    return (
        <section id="profile" className="container my-5" style={{ maxWidth: '600px', paddingTop: '100px' }}>
            <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '40px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                <h2>Gestión de Perfil de {user.name}</h2>
                <p>Email de la cuenta: **{user.email}**</p>

                {/* Mensaje de éxito */}
                {successMessage && (
                    <div className="alert alert-success mt-3" role="alert">
                        {successMessage}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    {/* CAMPO NOMBRE */}
                    <div className="form-group mb-3">
                        <label htmlFor="profile-name">Nombre visible:</label>
                        <input
                            type="text"
                            id="profile-name"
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

                    {/* CAMPO BIOGRAFÍA */}
                    <div className="form-group mb-3">
                        <label htmlFor="profile-bio">Biografía / Sobre mí:</label>
                        <textarea
                            id="profile-bio"
                            className={`form-control ${errorBio ? 'is-invalid' : ''}`}
                            rows={3}
                            value={bio}
                            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                                setBio(e.target.value);
                                validarBio(e.target.value); // Validar al escribir
                            }}
                            onBlur={() => validarBio(bio)} // Validar al perder el foco
                        />
                        {/* Mensaje de error */}
                        {errorBio && <div className="text-danger mt-1">{errorBio}</div>}
                    </div>

                    {/* CAMPO DIRECCIÓN */}
                    <div className="form-group mb-3">
                        <label htmlFor="profile-address">Dirección de Envío (Opcional):</label>
                        <input
                            type="text"
                            id="profile-address"
                            className="form-control"
                            value={address}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAddress(e.target.value)}
                        />
                    </div>

                    {/* BOTONES */}
                    <button
                        type="submit"
                        className="btn btn-warning me-2"
                        style={{ backgroundColor: '#FFD700', color: '#000', fontWeight: 'bold' }}
                        disabled={isFormInvalid} // Deshabilitar si el formulario no es válido
                    >
                        Guardar Cambios
                    </button>
                    {/* 👈 Usamos Link en lugar del botón onClick={() => onNavigate('home')} */}
                    <Link to="/" className="btn btn-secondary">
                        Cancelar
                    </Link>
                </form>
            </div>

        </section>
    );
}

export default ProfileManager;
