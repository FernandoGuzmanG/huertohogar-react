import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { ALL_PRODUCTS } from '../components/ProductsData';
import type { Product } from '../App';

interface ProductListProps {
    onAddToCart: (product: Product) => void;
}

const ProductList: React.FC<ProductListProps> = ({ onAddToCart }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('todas');
    const [filteredProducts, setFilteredProducts] = useState<Product[]>(ALL_PRODUCTS);


    useEffect(() => {
        const lowerSearchTerm = searchTerm.toLowerCase();

        const results = ALL_PRODUCTS.filter(p =>
            (categoryFilter === 'todas' || p.categoria === categoryFilter) &&
            (lowerSearchTerm === '' ||
                p.nombre.toLowerCase().includes(lowerSearchTerm) ||
                p.descripcion.toLowerCase().includes(lowerSearchTerm) ||
                p.categoriaNombre.toLowerCase().includes(lowerSearchTerm))
        );

        setFilteredProducts(results);
    }, [searchTerm, categoryFilter]);

    const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setCategoryFilter(e.target.value);
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    };

    return (
        <section id="productos" className="seccion-productos">
            <div className="contenedor">
                <h2>Nuestros Productos</h2>

                <div className="contenedor-filtros">
                    <div className="filtros">
                        <label htmlFor="filtro-categoria">Filtrar por categoría:</label>
                        <select
                            id="filtro-categoria"
                            value={categoryFilter}
                            onChange={handleCategoryChange}
                        >
                            <option value="todas">Todas las categorías</option>
                            <option value="frutas">Frutas Frescas</option>
                            <option value="verduras">Verduras Orgánicas</option>
                            <option value="organicos">Productos Orgánicos</option>
                            <option value="lacteos">Productos Lácteos</option>
                        </select>
                    </div>

                    <div className="contenedor-busqueda">
                        <input
                            type="text"
                            id="entrada-busqueda"
                            placeholder="Buscar productos..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                        />
                        <button onClick={() => console.log("Búsqueda activada")}>🔍</button>
                    </div>
                </div>

                <div className="rejilla-productos" id="rejilla-productos">
                    {filteredProducts.length === 0 ? (
                        <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '2rem' }}>
                            <h3>No se encontraron productos</h3>
                            <p>Intenta con otros términos de búsqueda o selecciona otra categoría.</p>
                        </div>
                    ) : (
                        filteredProducts.map((p, index) => (
                            <ProductCard
                                key={p.id}
                                producto={p}
                                index={index}
                                onAddToCart={onAddToCart}
                            />
                        ))
                    )}
                </div>
            </div>
        </section>
    );
}

export default ProductList;
