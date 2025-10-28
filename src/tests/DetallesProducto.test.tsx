import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import DetallesProducto from '../pages/DetallesProducto';
import type { Product } from '../App';

vi.mock('../components/ProductsData', () => {
    const productoExistente: Product = {
        id: 'FR001',
        nombre: 'Manzanas Fuji',
        precio: 1200,
        stock: 150,
        descripcion: 'Manzanas Fuji crujientes y dulces, cultivadas en el Valle del Maule Perfectas para meriendas saludables o como ingrediente en postres. Estas manzanas son conocidas por su textura firme y su sabor equilibrado entre dulce y ácido.',
        categoria: 'frutas',
        categoriaNombre: 'Frutas Frescas',
        unidad: 'kilo',
        origen: 'Valle del Maule',
        imagen: 'https://freshmate.cl/cdn/shop/files/manzanas_fuji_en_bowl_de_madera_21_11zon.webp?v=1724716431'
    };

    const productoAgotado: Product = {
        id: 'FR002',
        nombre: 'Naranjas Valencia',
        precio: 1000,
        stock: 0,
        descripcion: 'Jugosas y ricas en vitamina C, estas naranjas Valencia son ideales para zumos frescos y refrescantes. Cultivadas en condiciones climáticas óptimas que aseguran su dulzura y jugosidad.',
        categoria: 'frutas',
        categoriaNombre: 'Frutas Frescas',
        unidad: 'kilo',
        origen: 'Región de Coquimbo',
        imagen: 'https://www.fetasoller.com/userFiles/Image/Shop/Artikel/Fruechte_Gemuese/Zitrusfruechte/00016_valencia.jpg'
    };

    return {
        ALL_PRODUCTS: [productoExistente, productoAgotado],
    };
});

const mockOnAddToCart = vi.fn();

const renderWithRouter = (id: string) => {
    render(
        <MemoryRouter initialEntries={[`/producto/${id}`]}>
            <Routes>
                <Route path="/producto/:id" element={<DetallesProducto onAddToCart={mockOnAddToCart} />} />
            </Routes>
        </MemoryRouter>
    );
};

describe('DetallesProducto', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('muestra mensaje de producto no encontrado si id no existe', () => {
        renderWithRouter('NO_EXISTE');

        expect(screen.getByText(/Producto no encontrado/i)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /Volver al inicio/i })).toBeInTheDocument();
    });

    it('renderiza correctamente un producto existente', () => {
        renderWithRouter('FR001');

        expect(screen.getByText('Manzanas Fuji')).toBeInTheDocument();
        expect(screen.getByText(/Manzanas Fuji crujientes y dulces/i)).toBeInTheDocument();
        expect(screen.getByText(/\$1.200/i)).toBeInTheDocument();
        expect(screen.getByText('Frutas Frescas')).toBeInTheDocument();
        expect(screen.getByText(/Stock disponible/i)).toBeInTheDocument();
    });

    it('permite cambiar la cantidad dentro del stock', () => {
        renderWithRouter('FR001');

        const input = screen.getByLabelText(/Cantidad/i) as HTMLInputElement;

        fireEvent.change(input, { target: { value: '3' } });
        expect(input.value).toBe('3');

        fireEvent.change(input, { target: { value: '200' } });
        expect(input.value).toBe('150');

        fireEvent.change(input, { target: { value: '0' } });
        expect(input.value).toBe('1');
    });

    it('llama a onAddToCart con la cantidad correcta', () => {
        renderWithRouter('FR001');

        const input = screen.getByLabelText(/Cantidad/i) as HTMLInputElement;
        fireEvent.change(input, { target: { value: '5' } });

        const button = screen.getByRole('button', { name: /Agregar 5 al Carrito/i });
        fireEvent.click(button);

        expect(mockOnAddToCart).toHaveBeenCalledWith(
            expect.objectContaining({ id: 'FR001', nombre: 'Manzanas Fuji' }),
            5
        );
    });

    it('deshabilita el input y el botón si el producto está agotado', () => {
        renderWithRouter('FR002');

        const input = screen.getByLabelText(/Cantidad/i) as HTMLInputElement;
        const button = screen.getByRole('button', { name: /Agotado/i });

        expect(input).toBeDisabled();
        expect(button).toBeDisabled();
    });
});
