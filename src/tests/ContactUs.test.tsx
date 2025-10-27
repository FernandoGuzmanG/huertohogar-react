import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ContactUs from "../pages/ContactUs"; 

// Mockeamos window.alert para evitar que detenga el entorno de pruebas
const mockAlert = vi.spyOn(window, 'alert').mockImplementation(() => {});

describe("ContactUs Component (Simplified)", () => {
    
    beforeEach(() => {
        vi.clearAllMocks();
    });

    // --- UTILITY FUNCTION: Simplificamos el llenado de campos usando fireEvent ---
    const fillForm = (name = '', email = '', message = '') => {
        const nameInput = screen.getByLabelText(/Nombre:/i);
        const emailInput = screen.getByLabelText(/Correo Electrónico:/i);
        const messageInput = screen.getByLabelText(/Mensaje:/i);

        fireEvent.change(nameInput, { target: { value: name } });
        fireEvent.change(emailInput, { target: { value: email } });
        fireEvent.change(messageInput, { target: { value: message } });
    };


    // --- TEST 1: Renderizado y Estado Inicial ---
    it("debe renderizar todos los campos y el botón debe estar deshabilitado inicialmente", () => {
        render(<ContactUs />);

        expect(screen.getByRole('heading', { level: 2, name: /Contacto/i })).toBeInTheDocument();
        expect(screen.getByLabelText(/Nombre:/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Correo Electrónico:/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Mensaje:/i)).toBeInTheDocument();

        const submitButton = screen.getByRole('button', { name: /Enviar Mensaje/i });
        expect(submitButton).toBeDisabled();
    });


    // --- TEST 2: Validación de Campos Vacíos y Submit ---
    it("debe mostrar errores al intentar enviar el formulario con campos vacíos", () => {
        const { container } = render(<ContactUs />);

        const formElement = container.querySelector('form');
        if (formElement) {
            fireEvent.submit(formElement); 
        }
       
        expect(screen.getByText(/El nombre no puede estar vacío/i)).toBeInTheDocument();
        expect(screen.getByText(/El email es obligatorio/i)).toBeInTheDocument();
        expect(screen.getByText(/El mensaje no puede estar vacío/i)).toBeInTheDocument();

        expect(mockAlert).not.toHaveBeenCalled();
    });


    // --- TEST 3: Validación de Email Inválido ---
    it("debe mostrar error para formato de email no válido", () => {
        render(<ContactUs />);
        
        const emailInput = screen.getByLabelText(/Correo Electrónico:/i);

        fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
        
        expect(screen.getByText(/Formato de email no válido/i)).toBeInTheDocument();
    });
    
    // --- TEST 4: Validación de Longitud del Mensaje ---
    it("debe mostrar errores si el mensaje es muy corto o muy largo", () => {
        render(<ContactUs />);
        
        const messageInput = screen.getByLabelText(/Mensaje:/i);

        fireEvent.change(messageInput, { target: { value: 'Short' } });
        expect(screen.getByText(/El mensaje debe tener al menos 10 caracteres/i)).toBeInTheDocument();
        
        const longText = 'A'.repeat(301);
        fireEvent.change(messageInput, { target: { value: longText } });
        expect(screen.getByText(/El mensaje no puede superar los 300 caracteres/i)).toBeInTheDocument();
    });


    // --- TEST 5: Envío Exitoso y Reseteo ---
    it("debe permitir el envío, mostrar alerta y resetear los campos con datos válidos", () => {
        render(<ContactUs />);
        
        const testName = 'Test User';
        const testEmail = 'user@huertohogar.cl';
        const testMessage = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA.';

        fillForm(testName, testEmail, testMessage);
        
        const nameInput = screen.getByLabelText(/Nombre:/i);
        const submitButton = screen.getByRole('button', { name: /Enviar Mensaje/i });

        expect(submitButton).toBeEnabled();

        fireEvent.click(submitButton);

        expect(mockAlert).toHaveBeenCalledTimes(1);
        expect(mockAlert).toHaveBeenCalledWith(`¡Mensaje enviado! Gracias ${testName}, pronto te contactaremos.`);

        expect(nameInput).toHaveValue('');
        expect(submitButton).toBeDisabled();
    });
});