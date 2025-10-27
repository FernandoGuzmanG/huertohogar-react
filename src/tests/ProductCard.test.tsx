import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ProductCard from '../components/ProductCard';
import type { Product } from '../App';

vi.mock('react-router-dom', () => ({
  Link: vi.fn(({ to, children }) => <a href={to}>{children}</a>),
}));

// --- Datos de Prueba ---
const mockProduct: Product = {
    id: 'FR001',
    nombre: 'Manzanas Fuji',
    precio: 1200,
    stock: 150,
    descripcion: 'Manzanas Fuji crujientes y dulces.',
    categoria: 'frutas',
    categoriaNombre: 'Frutas Frescas',
    unidad: 'kilo',
    origen: 'Valle del Maule',
    imagen: 'mock-image-url.jpg'
};

const mockIndex = 0;

describe('ProductCard Component', () => {

    const mockOnAddToCart = vi.fn();

    const setup = (productProps: Product = mockProduct, index: number = mockIndex) => {
        return render(
            <ProductCard
                producto={productProps}
                index={index}
                onAddToCart={mockOnAddToCart}
            />
        );
    };

    // --- TEST 1: Renderizado básico de la información ---
    it('debe renderizar el nombre, la categoría y la descripción del producto', () => {
        setup();

        expect(screen.getByRole('heading', { level: 3, name: mockProduct.nombre })).toBeInTheDocument();
        
        expect(screen.getByText(mockProduct.categoriaNombre)).toBeInTheDocument();
        
        expect(screen.getByText(mockProduct.descripcion)).toBeInTheDocument();

        const img = screen.getByAltText(mockProduct.nombre) as HTMLImageElement;
        expect(img).toBeInTheDocument();
        expect(img.src).toContain(mockProduct.imagen);
    });


    // --- TEST 2: Manejo de onAddToCart al hacer click en el botón ---
    it('debe llamar a onAddToCart con el producto correcto al hacer click', () => {
        setup();

        const addButton = screen.getByRole('button', { name: /Agregar al Carrito/i });
        
        fireEvent.click(addButton);

        expect(mockOnAddToCart).toHaveBeenCalledTimes(1);
        
        expect(mockOnAddToCart).toHaveBeenCalledWith(mockProduct);
    });

    // --- TEST 3: Renderizado del enlace de Ver Detalles ---
    it('debe contener un enlace de "Ver Detalles" que apunte a la URL correcta', () => {
        setup();

        const detailLink = screen.getByRole('link', { name: /Ver Detalles/i });

        expect(detailLink).toBeInTheDocument();

        expect(detailLink).toHaveAttribute('href', `/producto/${mockProduct.id}`);
    });

    
});