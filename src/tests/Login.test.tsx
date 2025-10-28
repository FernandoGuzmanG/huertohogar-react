import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Login from '../pages/Login';
import '@testing-library/jest-dom';

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  // 👇 Tipamos correctamente el import original
  const actual = await vi.importActual<typeof import("react-router-dom")>("react-router-dom");
  
  return {
    ...actual,
    useNavigate: () => mockNavigate, // Sobrescribimos useNavigate
  };
});

describe('Login Component', () => {
    // Mock para la función onLogin (prop) que simula el inicio de sesión
    const mockOnLogin = vi.fn();

    // Limpia el estado de los mocks antes de cada test
    beforeEach(() => {
        vi.clearAllMocks();
    });

    // --- UTILITIES ---

    // Función para simular la interacción completa en un campo de texto
    const typeIntoField = (labelText: RegExp, value: string) => {
        const input = screen.getByLabelText(labelText);
        fireEvent.change(input, { target: { value } });
        fireEvent.blur(input); // Importante para validar onBlur
        return input;
    };

    // --- TEST 1: Renderizado Inicial y Estado del Botón ---
    it('debe renderizar todos los campos, el título y el botón de Ingresar inicialmente deshabilitado', () => {
        render(<Login onLogin={mockOnLogin} />);

        expect(screen.getByRole('heading', { name: /Iniciar Sesión/i })).toBeInTheDocument();
        expect(screen.getByLabelText(/Email:/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Contraseña:/i)).toBeInTheDocument();
        
        const ingresarButton = screen.getByRole('button', { name: /Ingresar/i });
        const registerButton = screen.getByRole('button', { name: /Regístrate/i });

        expect(ingresarButton).toBeDisabled();
        expect(registerButton).toBeEnabled();
    });


    it('debe mostrar errores de validación para el campo Email', async () => {
        render(<Login onLogin={mockOnLogin} />);
        
        const emailInput = screen.getByLabelText(/Email:/i);
        fireEvent.blur(emailInput);
        
        await waitFor(() => {
            expect(screen.getByText('El email es obligatorio.')).toBeInTheDocument();
        });

        fireEvent.change(emailInput, { target: { value: 'test@' } });
        fireEvent.blur(emailInput);
        
        await waitFor(() => {
            expect(screen.getByText('Formato de email no válido.')).toBeInTheDocument();
        });

        fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
        fireEvent.blur(emailInput);
        
        await waitFor(() => {
            expect(screen.queryByText(/Formato de email no válido/i)).not.toBeInTheDocument();
        });
    });

    
    it('debe mostrar errores de validación para el campo Contraseña', async () => {
        render(<Login onLogin={mockOnLogin} />);
        
        const passwordInput = screen.getByLabelText(/Contraseña:/i);
        fireEvent.blur(passwordInput);

        await waitFor(() => {
            expect(screen.getByText('La contraseña es obligatoria.')).toBeInTheDocument();
        });

        fireEvent.change(passwordInput, { target: { value: '123' } });
        fireEvent.blur(passwordInput);

        await waitFor(() => {
            expect(screen.getByText(/al menos 6 caracteres/i)).toBeInTheDocument();
        });

        fireEvent.change(passwordInput, { target: { value: 'password123' } });
        fireEvent.blur(passwordInput);

        await waitFor(() => {
            expect(screen.queryByText(/La contraseña es obligatoria/i)).not.toBeInTheDocument();
        });
    });

    it('debe navegar a "/register" al hacer clic en el botón de registro', () => {
        render(<Login onLogin={mockOnLogin} />);

        const registerButton = screen.getByRole('button', { name: /Regístrate/i });
        fireEvent.click(registerButton);

        expect(mockNavigate).toHaveBeenCalledTimes(1);
        expect(mockNavigate).toHaveBeenCalledWith('/register');
    });

    // --- TEST 5: Envío Exitoso (Login) ---
    it('debe llamar a onLogin y navegar a "/" tras un envío exitoso', async () => {
        render(<Login onLogin={mockOnLogin} />);

        typeIntoField(/Email:/i, 'user@app.com');
        typeIntoField(/Contraseña:/i, '123456');

        const ingresarButton = screen.getByRole('button', { name: /Ingresar/i });
        
        await waitFor(() => {
            expect(ingresarButton).toBeEnabled();
        });
        
        fireEvent.click(ingresarButton);

        expect(mockOnLogin).toHaveBeenCalledTimes(1);
        expect(mockOnLogin).toHaveBeenCalledWith({ email: 'user@app.com', name: 'user' });

        expect(mockNavigate).toHaveBeenCalledTimes(1);
        expect(mockNavigate).toHaveBeenCalledWith('/');
    });
    
});