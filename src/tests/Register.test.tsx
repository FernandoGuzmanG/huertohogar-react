import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Register from '../pages/Register';
import '@testing-library/jest-dom';


const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<typeof import("react-router-dom")>("react-router-dom");
  
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('Register Component', () => {
    const mockOnRegister = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
    });


    const typeIntoField = (labelText: RegExp, value: string) => {
        const input = screen.getByLabelText(labelText);
        fireEvent.change(input, { target: { value } });
        fireEvent.blur(input); 
        return input;
    };

    it('debe renderizar todos los campos, el título y el botón de Registrarme inicialmente deshabilitado', () => {
        render(<Register onRegister={mockOnRegister} />);

        expect(screen.getByRole('heading', { name: /Registrarse/i })).toBeInTheDocument();
        expect(screen.getByLabelText(/Nombre Completo:/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Email:/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Contraseña:/i)).toBeInTheDocument();

        const registerButton = screen.getByRole('button', { name: /Registrarme/i });
        const loginButton = screen.getByRole('button', { name: /Inicia Sesión/i });

        expect(registerButton).toBeDisabled();
        expect(loginButton).toBeEnabled();
    });

    it('debe mostrar error de validación para el campo Nombre al dejarlo vacío', async () => {
        render(<Register onRegister={mockOnRegister} />);

        const nameInput = screen.getByLabelText(/Nombre Completo:/i);
        fireEvent.blur(nameInput);

        await waitFor(() => {
            expect(screen.getByText('El nombre es obligatorio.')).toBeInTheDocument();
        });

        fireEvent.change(nameInput, { target: { value: 'Jane Doe' } });
        fireEvent.blur(nameInput);

        await waitFor(() => {
            expect(screen.queryByText('El nombre es obligatorio.')).not.toBeInTheDocument();
        });
    });

    it('debe mostrar errores de validación para el campo Email (vacío e inválido)', async () => {
        render(<Register onRegister={mockOnRegister} />);

        const emailInput = screen.getByLabelText(/Email:/i);

        fireEvent.blur(emailInput);
        await waitFor(() => {
            expect(screen.getByText('El email es obligatorio.')).toBeInTheDocument();
        });

        fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
        fireEvent.blur(emailInput);
        await waitFor(() => {
            expect(screen.getByText('Formato de email no válido.')).toBeInTheDocument();
        });

        fireEvent.change(emailInput, { target: { value: 'user.test@domain.com' } });
        fireEvent.blur(emailInput);
        await waitFor(() => {
            expect(screen.queryByText(/Formato de email no válido/i)).not.toBeInTheDocument();
        });
    });

    it('debe mostrar errores de validación para el campo Contraseña (vacío y longitud < 8)', async () => {
        render(<Register onRegister={mockOnRegister} />);

        const passwordInput = screen.getByLabelText(/Contraseña:/i);

        fireEvent.blur(passwordInput);
        await waitFor(() => {
            expect(screen.getByText('La contraseña es obligatoria.')).toBeInTheDocument();
        });

        fireEvent.change(passwordInput, { target: { value: 'short' } });
        fireEvent.blur(passwordInput);
        await waitFor(() => {
            expect(screen.getByText(/al menos 8 caracteres/i)).toBeInTheDocument();
        });

        fireEvent.change(passwordInput, { target: { value: 'validpass123' } });
        fireEvent.blur(passwordInput);
        await waitFor(() => {
            expect(screen.queryByText(/La contraseña es obligatoria/i)).not.toBeInTheDocument();
        });
    });

    it('debe navegar a "/login" al hacer clic en el botón "Inicia Sesión"', () => {
        render(<Register onRegister={mockOnRegister} />);

        const loginButton = screen.getByRole('button', { name: /Inicia Sesión/i });
        fireEvent.click(loginButton);

        expect(mockNavigate).toHaveBeenCalledTimes(1);
        expect(mockNavigate).toHaveBeenCalledWith('/login');
    });

    it('debe llamar a onRegister y navegar a "/" tras un envío exitoso', async () => {
        render(<Register onRegister={mockOnRegister} />);

        typeIntoField(/Nombre Completo:/i, 'Alice Johnson');
        typeIntoField(/Email:/i, 'alice@test.com');
        typeIntoField(/Contraseña:/i, 'securepass123');

        const submitButton = screen.getByRole('button', { name: /Registrarme/i });

        await waitFor(() => {
            expect(submitButton).toBeEnabled();
        });

        fireEvent.click(submitButton);

        expect(mockOnRegister).toHaveBeenCalledTimes(1);
        expect(mockOnRegister).toHaveBeenCalledWith({ name: 'Alice Johnson', email: 'alice@test.com' });

        expect(mockNavigate).toHaveBeenCalledTimes(1);
        expect(mockNavigate).toHaveBeenCalledWith('/');
    });

});