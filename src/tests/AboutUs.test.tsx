import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import AboutUs from "../pages/AboutUs";

const LOCATIONS = [
    { name: '📍 Santiago', src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3330.360506509817!2d-70.6483!3d-33.4569!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662c59f9519c3bb%3A0xbbb!2sSantiago%2C%20Chile!5e0!3m2!1ses!2scl!4v1695699999999' },
    { name: '📍 Puerto Montt', src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3346.444067640844!2d-72.942!3d-41.4717!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9617375edcd9b9b9%3A0xbbb!2sPuerto%20Montt%2C%20Chile!5e0!3m2!1ses!2scl!4v1695700000000' },
    { name: '📍 Villarrica', src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3349.3944289518!2d-72.226!3d-39.285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9614f12a1c6d63c3%3A0xbbb!2sVillarrica%2C%20Chile!5e0!3m2!1ses!2scl!4v1695700100000' },
    { name: '📍 Nacimiento', src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3340.365163195598!2d-72.674!3d-37.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x966b65f6c6f7a77d%3A0xbbb!2sNacimiento%2C%20Chile!5e0!3m2!1ses!2scl!4v1695700200000' },
    { name: '📍 Viña del Mar', src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3332.065490743021!2d-71.552!3d-33.024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9689de23ad1d5b6d%3A0xbbb!2sVi%C3%B1a%20del%20Mar%2C%20Chile!5e0!3m2!1ses!2scl!4v1695700300000' },
    { name: '📍 Valparaíso', src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3331.76042345609!2d-71.612!3d-33.0472!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9689e12f234ba3f5%3A0xbbb!2sValpara%C3%ADso%2C%20Chile!5e0!3m2!1ses!2scl!4v1695700400000' },
    { name: '📍 Concepción', src: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3339.30211159354!2d-73.0498!3d-36.827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9669b5ddfbd85f67%3A0xbbb!2sConcepci%C3%B3n%2C%20Chile!5e0!3m2!1ses!2scl!4v1695700500000' },
];


describe("AboutUs Component", () => {
    
    // PRUEBA 1: Verificar la renderización del título principal y del video
    it("debe renderizar el título principal y el iframe de YouTube", () => {
        render(<AboutUs />);
        expect(screen.getByRole('heading', { level: 2, name: /Sobre Nosotros/i })).toBeInTheDocument();

        const youtubeIframe = screen.getByTitle("Video HuertoHogar");
        expect(youtubeIframe).toBeInTheDocument();
        expect(youtubeIframe).toHaveAttribute('src', 'https://www.youtube.com/embed/7Xoc9XtDg1w');
    });

    // PRUEBA 2: Verificar el contenido de Misión y Visión
    it("debe renderizar los títulos de Misión y Visión", () => {
        render(<AboutUs />);

        expect(screen.getByRole('heading', { level: 3, name: /Nuestra Misión/i })).toBeInTheDocument();

        expect(screen.getByRole('heading', { level: 3, name: /Nuestra Visión/i })).toBeInTheDocument();
    });

    it("debe renderizar todas las ubicaciones y sus iframes de Google Maps", () => {
        render(<AboutUs />);

        expect(screen.getByRole('heading', { level: 3, name: /Nuestras Ubicaciones/i })).toBeInTheDocument();

        const locationNames = screen.getAllByText(/📍\s\w+/); 
        expect(locationNames).toHaveLength(LOCATIONS.length);

        const santiagoIframe = screen.getByTitle("Mapa de ubicación en Santiago");
        expect(santiagoIframe).toBeInTheDocument();
        expect(santiagoIframe).toHaveAttribute('src', LOCATIONS[0].src);

        const concepcionIframe = screen.getByTitle("Mapa de ubicación en Concepción");
        expect(concepcionIframe).toBeInTheDocument();
        expect(concepcionIframe).toHaveAttribute('src', LOCATIONS[LOCATIONS.length - 1].src);
    });

    // PRUEBA 4: Verificar la sección de Impacto
    it("debe renderizar los títulos de la sección de Impacto", () => {
        render(<AboutUs />);

        expect(screen.getByRole('heading', { level: 3, name: /Nuestro Impacto/i })).toBeInTheDocument();

        expect(screen.getByRole('heading', { level: 4, name: /🌱 Sostenibilidad/i })).toBeInTheDocument();
        expect(screen.getByRole('heading', { level: 4, name: /🤝 Comunidad/i })).toBeInTheDocument();
        expect(screen.getByRole('heading', { level: 4, name: /🥬 Calidad/i })).toBeInTheDocument();
    });
});