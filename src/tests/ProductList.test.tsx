import { describe, test, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import type { Product } from '../App';
import ProductList from '../pages/ProductList';

vi.mock('../components/ProductsData', () => {
    const MOCK_PRODUCTS: Product[] = [
        { id: 'FR001', nombre: 'Manzana', categoria: 'frutas', categoriaNombre: 'Frutas Frescas', descripcion: 'Roja', precio: 1, stock: 1, unidad: 'kilo', origen: 'local', imagen: '' },
        { id: 'VR001', nombre: 'Zanahoria', categoria: 'verduras', categoriaNombre: 'Verduras Orgánicas', descripcion: 'Larga', precio: 1, stock: 1, unidad: 'kilo', origen: 'local', imagen: '' },
        { id: 'PO001', nombre: 'Miel', categoria: 'organicos', categoriaNombre: 'Productos Orgánicos', descripcion: 'Dulce', precio: 1, stock: 1, unidad: 'frasco', origen: 'local', imagen: '' },
        { id: 'FR002', nombre: 'Naranja', categoria: 'frutas', categoriaNombre: 'Frutas Frescas', descripcion: 'Cítrica', precio: 1, stock: 1, unidad: 'kilo', origen: 'local', imagen: '' }
    ];

    return {
        ALL_PRODUCTS: MOCK_PRODUCTS,
    };
});


const mockProps = {
    onAddToCart: vi.fn(),
};

const renderProductList = (props = mockProps) => {
    return render(
        <BrowserRouter>
            <ProductList {...props} />
        </BrowserRouter>
    );
};

describe('ProductList.tsx', () => {

    test('debe renderizar todos los productos mockeados', () => {
        renderProductList();
        
        expect(screen.getByText('Manzana')).toBeInTheDocument();
        expect(screen.getByText('Zanahoria')).toBeInTheDocument();
        expect(screen.getByText('Miel')).toBeInTheDocument();
        expect(screen.getByText('Naranja')).toBeInTheDocument();
        
    });

    test('debe filtrar los productos por categoría "Verduras"', () => {
        renderProductList();
        
        const categorySelect = screen.getByLabelText(/Filtrar por categoría:/i);        
        fireEvent.change(categorySelect, { target: { value: 'verduras' } });
        
        expect(screen.queryByText('Manzana')).not.toBeInTheDocument();
        expect(screen.queryByText('Miel')).not.toBeInTheDocument();
        expect(screen.queryByText('Naranja')).not.toBeInTheDocument();
        expect(screen.getByText('Zanahoria')).toBeInTheDocument();
    });

    test('debe llamar a onAddToCart al hacer clic en un botón "Agregar al Carrito"', () => {
        renderProductList();
        
        const addButton = screen.getAllByRole('button', { name: /Agregar al Carrito/i })[0];
        
        fireEvent.click(addButton);
        
        expect(mockProps.onAddToCart).toHaveBeenCalledTimes(1);
        expect(mockProps.onAddToCart).toHaveBeenCalledWith(
            expect.objectContaining({ id: 'FR001', nombre: 'Manzana' })
        );
    });

    test('debe filtrar los productos por búsqueda', () => {
        renderProductList();

        const searchInput = screen.getByPlaceholderText(/Buscar productos.../i);

        fireEvent.change(searchInput, { target: { value: 'Manzana' } });

        expect(screen.queryByText('Zanahoria')).not.toBeInTheDocument();
        expect(screen.queryByText('Miel')).not.toBeInTheDocument();
        expect(screen.queryByText('Naranja')).not.toBeInTheDocument();
        expect(screen.getByText('Manzana')).toBeInTheDocument();
        
    });
});