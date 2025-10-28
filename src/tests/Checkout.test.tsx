import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Checkout from "../pages/Checkout";

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual<typeof import("react-router-dom")>("react-router-dom");
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

const mockConfirm = vi.fn();
const mockAlert = vi.fn();
vi.stubGlobal("confirm", mockConfirm);
vi.stubGlobal("alert", mockAlert);

describe("<Checkout />", () => {
    const mockOnUpdateProfile = vi.fn();
    const mockOnClearCart = vi.fn();

    const user = {
        id: "user-123",
        name: "Juan Test",
        email: "juan@test.cl",
        isLoggedIn: true,
        bio: "Usuario de prueba",
        address: "Dirección de prueba",
        rut: "12.345.678-5",
        phone: "+56 9 1234 5678"
    };

    const cartItems = [
        {
            id: "FR001",
            nombre: "Manzanas Fuji",
            precio: 1200,
            stock: 150,
            descripcion: "Manzanas dulces",
            categoria: "frutas",
            categoriaNombre: "Frutas Frescas",
            unidad: "kilo",
            origen: "Valle del Maule",
            imagen: "https://example.com/manzana.jpg",
            cantidad: 2,
        },
    ];

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("debería renderizar correctamente con productos en el carrito", () => {
        render(
            <MemoryRouter>
                <Checkout
                    user={user}
                    cartItems={cartItems}
                    onUpdateProfile={mockOnUpdateProfile}
                    onClearCart={mockOnClearCart}
                />
            </MemoryRouter>
        );

        expect(screen.getByText("Finalizar Compra")).toBeInTheDocument();
        expect(screen.getByLabelText(/Nombre Completo/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Correo Electrónico/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Dirección de Envío/i)).toBeInTheDocument();
        expect(screen.getByText(/Resumen del Pedido/i)).toBeInTheDocument();
        expect(screen.getByText(/\$2\.400 CLP/i)).toBeInTheDocument(); // subtotal
    });

    it("debería procesar el pedido correctamente cuando los datos son válidos y confirmar la compra", async () => {
        mockConfirm.mockReturnValueOnce(true);

        render(
            <MemoryRouter>
                <Checkout
                    user={user}
                    cartItems={cartItems}
                    onUpdateProfile={mockOnUpdateProfile}
                    onClearCart={mockOnClearCart}
                />
            </MemoryRouter>
        );

        const submitButton = screen.getByRole("button", { name: /Confirmar Pedido y Pagar/i });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(mockConfirm).toHaveBeenCalled();
            expect(mockOnUpdateProfile).toHaveBeenCalledWith(
                expect.objectContaining({
                    name: user.name,
                    email: user.email,
                    address: user.address,
                    rut: user.rut,
                })
            );
            expect(mockOnClearCart).toHaveBeenCalled();
            expect(mockAlert).toHaveBeenCalledWith("¡Pedido realizado con éxito! Gracias por tu compra. 😊");
            expect(mockNavigate).toHaveBeenCalledWith("/");
        });
    });

    it("debería cancelar el pedido si el usuario rechaza la confirmación", async () => {
        mockConfirm.mockReturnValueOnce(false);

        render(
            <MemoryRouter>
                <Checkout
                    user={user}
                    cartItems={cartItems}
                    onUpdateProfile={mockOnUpdateProfile}
                    onClearCart={mockOnClearCart}
                />
            </MemoryRouter>
        );

        const submitButton = screen.getByRole("button", { name: /Confirmar Pedido y Pagar/i });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(mockConfirm).toHaveBeenCalled();
            expect(mockAlert).toHaveBeenCalledWith("Pedido cancelado.");
            expect(mockOnClearCart).not.toHaveBeenCalled();
        });
    });

    it("debería mostrar formulario de tarjeta si se elige pago con tarjeta", () => {
        render(
            <MemoryRouter>
                <Checkout
                    user={user}
                    cartItems={cartItems}
                    onUpdateProfile={mockOnUpdateProfile}
                    onClearCart={mockOnClearCart}
                />
            </MemoryRouter>
        );

        const cardOption = screen.getByLabelText(/Tarjeta de Crédito \/ Débito/i);
        fireEvent.click(cardOption);

        expect(screen.getByText("Datos de la Tarjeta")).toBeInTheDocument();
        expect(screen.getByLabelText(/Número de Tarjeta/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/CCV\/CVC/i)).toBeInTheDocument();
    });
});
