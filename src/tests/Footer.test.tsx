import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Footer from "../components/Footer";

describe("Footer Component", () => {
    // PRUEBA 1: Renderizado básico del componente
    it("debe renderizar el nombre de la empresa y la descripción", () => {
        render(<Footer />);
        expect(screen.getByRole('heading', { level: 4, name: /HuertoHogar/i })).toBeInTheDocument();
        expect(screen.getByText(/Conectando familias chilenas con el campo desde 2018/i)).toBeInTheDocument();
        expect(screen.getByText(/Todos los derechos reservados/i)).toBeInTheDocument();
        expect(screen.getByRole('heading', { level: 4, name: /Síguenos/i })).toBeInTheDocument();
        
        // Verificar los enlaces por su texto visible (incluyendo emojis)
        expect(screen.getByRole('link', { name: /📘 Facebook/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /📷 Instagram/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /🐦 Twitter/i })).toBeInTheDocument();

    });

});