import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter as Router } from "react-router-dom";
import Header from "../components/Header";

const mockUserLoggedIn = {
    id: "user-123",
    name: "Juan Test",
    email: "juan@test.cl",
    isLoggedIn: true,
    bio: "Usuario de prueba",
    address: "Dirección de prueba"
};

const mockUserLoggedOut = {
    id: "",
    name: "",
    email: "",
    isLoggedIn: false,
    bio: "",
    address: ""
};

const renderHeader = (user: typeof mockUserLoggedIn | null, cartCount: number, onLogout: () => void) => {
    return render(
        <Router>
            <Header
                user={user}
                cartCount={cartCount}
                onLogout={onLogout}
            />
        </Router>
    );
};

describe("Header Component", () => {
    const onLogoutMock = vi.fn();

    // PRUEBA 1: Verificar la visualización de elementos comunes
    it("debe renderizar el título 'HuertoHogar' y los enlaces principales", () => {
        renderHeader(null, 0, onLogoutMock);

        expect(screen.getByText(/HuertoHogar/i)).toBeInTheDocument();

        expect(screen.getByText("Inicio")).toBeInTheDocument();
        expect(screen.getByText("Productos")).toBeInTheDocument();
        expect(screen.getByText("Nosotros")).toBeInTheDocument();
        expect(screen.getByText("Contacto")).toBeInTheDocument();
    });

    // PRUEBA 2: Mostrar el contador de artículos del carrito
    it("debe mostrar el número correcto de artículos en el carrito", () => {
        const testCartCount = 5;
        renderHeader(null, testCartCount, onLogoutMock);

        expect(screen.getByText("Carrito", { exact: false })).toBeInTheDocument();

        const cartCountElement = screen.getByText(String(testCartCount));
        expect(cartCountElement).toBeInTheDocument();
        expect(cartCountElement).toHaveAttribute("id", "contador-carrito");
    });

    // PRUEBA 3: Renderizado cuando el USUARIO HA INICIADO SESIÓN
    describe("Cuando el usuario está autenticado", () => {
        it("debe mostrar el mensaje de bienvenida, Editar Perfil y Cerrar Sesión", () => {
            renderHeader(mockUserLoggedIn, 0, onLogoutMock);

            expect(screen.getByText(`Hola, **${mockUserLoggedIn.name}**!`)).toBeInTheDocument();

            expect(screen.getByRole('link', { name: /Editar Perfil/i })).toBeInTheDocument();
            
            const logoutButton = screen.getByRole('button', { name: /Cerrar Sesión/i });
            expect(logoutButton).toBeInTheDocument();
        });

        it("debe llamar a onLogout cuando se hace clic en 'Cerrar Sesión'", () => {
            renderHeader(mockUserLoggedIn, 0, onLogoutMock);

            const logoutButton = screen.getByRole('button', { name: /Cerrar Sesión/i });
            
            fireEvent.click(logoutButton);

            expect(onLogoutMock).toHaveBeenCalledTimes(1);
        });
    });

    // PRUEBA 4: Renderizado cuando el USUARIO NO HA INICIADO SESIÓN
    describe("Cuando el usuario NO está autenticado", () => {
        it("debe mostrar los enlaces Iniciar Sesión y Registrarse", () => {
            renderHeader(mockUserLoggedOut, 0, onLogoutMock);

            expect(screen.getByRole('link', { name: /Iniciar Sesión/i })).toBeInTheDocument();
            expect(screen.getByRole('link', { name: /Registrarse/i })).toBeInTheDocument();

            expect(screen.queryByText(/Hola,/i)).not.toBeInTheDocument();
            expect(screen.queryByRole('button', { name: /Cerrar Sesión/i })).not.toBeInTheDocument();
        });
    });
});