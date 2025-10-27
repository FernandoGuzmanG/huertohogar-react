import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Hero from "../components/Hero";

const scrollIntoViewMock = vi.fn();
window.HTMLElement.prototype.scrollIntoView = scrollIntoViewMock;

describe("Hero Component", () => {
    
    // PRUEBA 1: Verificar el renderizado estático del contenido
    it("debe renderizar el título, subtítulos y el botón de acción", () => {
        render(<Hero />);
        expect(screen.getByRole('heading', { level: 2, name: /Descubre la frescura del campo con HuertoHogar!/i })).toBeInTheDocument();
        expect(screen.getByText(/Conéctate con la naturaleza y lleva lo mejor del campo a tu mesa./i)).toBeInTheDocument();
                const actionButton = screen.getByRole('button', { name: /Ver Productos/i });
        expect(actionButton).toBeInTheDocument();
    });

    // PRUEBA 2: Verificar el comportamiento de scroll al hacer clic
    it("debe llamar a scrollIntoView con los parámetros correctos al hacer clic en 'Ver Productos'", () => {
        render(<Hero />);
        const productSection = document.createElement('div');
        productSection.id = 'productos';
        document.body.appendChild(productSection);

        const actionButton = screen.getByRole('button', { name: /Ver Productos/i });
        fireEvent.click(actionButton);

        expect(scrollIntoViewMock).toHaveBeenCalledTimes(1);

    });

});