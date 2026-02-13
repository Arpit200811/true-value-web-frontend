import React, { createContext, useContext, useState, useEffect } from 'react';
import { products as masterProducts } from '../data/products';

const ProductsContext = createContext();

export const useProducts = () => {
    return useContext(ProductsContext);
};

export const ProductsProvider = ({ children }) => {
    const [products, setProducts] = useState(masterProducts);
    const [filteredProducts, setFilteredProducts] = useState(masterProducts);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);

    // Filter logic
    useEffect(() => {
        let result = products;

        // Apply search filter
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            result = result.filter(product =>
                product.name.toLowerCase().includes(query) ||
                product.description.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query)
            );
        }

        // Apply category filter
        if (activeCategory) {
            result = result.filter(product => product.category === activeCategory);
        }

        setFilteredProducts(result);
    }, [products, searchQuery, activeCategory]);

    const handleSearch = (query) => {
        setSearchQuery(query);
        if (query) setActiveCategory(null); // Reset category when searching
    };

    const handleCategoryFilter = (category) => {
        setActiveCategory(category);
        if (category) setSearchQuery(''); // Reset search when filtering by category
    };

    const resetFilters = () => {
        setSearchQuery('');
        setActiveCategory(null);
    };

    const getProductById = (id) => {
        return products.find(p => p.id === id);
    };

    return (
        <ProductsContext.Provider value={{
            products,
            filteredProducts,
            searchQuery,
            activeCategory,
            selectedProduct,
            setSelectedProduct,
            handleSearch,
            handleCategoryFilter,
            resetFilters,
            getProductById
        }}>
            {children}
        </ProductsContext.Provider>
    );
};
