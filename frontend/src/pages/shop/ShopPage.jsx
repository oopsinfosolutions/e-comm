

import React, { useEffect, useState } from 'react';

import productsData from '../../data/products.json';
import ProductCard from './ProductCard';
import ShopFiltering from './ShopFiltering';
import { useFetchAllProductsQuery } from '../../redux/features/products/productsApi';

const filter = {
  Categories: ['all', 'accessories', 'dress', 'jewellery', 'cosmetics'],
  color: ['all', 'black', 'red', 'gold', 'blue', 'silver', 'beige', 'green'],
  priceRange: [
    { label: 'under $50', min: 0, max: 50 },
    { label: '$50 - $100', min: 50, max: 100 },
    { label: '$100 - $200', min: 100, max: 200 },
    { label: '$200 and above', min: 200, max: Infinity },
  ],
};

const ShopPage = () => {
  // const [products, setProducts] = useState(productsData);
  const [filterState, setFilteredState] = useState({
    category: 'all',
    color: 'all',
    priceRange: '',
  });


  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(8);

  const { category, color, priceRange } = filterState;
  const [minPrice, maxPrice] = priceRange.split('-').map(Number);

  const { data: { products = [], totalPages, totalProducts } = {}, error, isLoading } = useFetchAllProductsQuery({
    category: category !== 'all' ? category : '',
    color: color !== 'all' ? color : '',
    minPrice: isNaN(minPrice) ? '' : minPrice,
    maxPrice: isNaN(maxPrice) ? '' : maxPrice,
    page: currentPage,
    limit: productsPerPage,
  })


  // filtering functions
  // const applyFilters = () => {
  //   let filteredProducts = productsData;

  //   // filter by category
  //   if (filterState.category && filterState.category !== 'all') {
  //     filteredProducts = filteredProducts.filter(
  //       (product) => product.category === filterState.category
  //     );
  //   }

  //   // filter by color
  //   if (filterState.color && filterState.color !== 'all') {
  //     filteredProducts = filteredProducts.filter(
  //       (product) => product.color === filterState.color
  //     );
  //   }

  //   // filter by priceRange
  //   if (filterState.priceRange && filterState.priceRange.includes('-')) {
  //     const [minPrice, maxPrice] = filterState.priceRange
  //       .split('-')
  //       .map(Number);
  //     if (!isNaN(minPrice) && !isNaN(maxPrice)) {
  //       filteredProducts = filteredProducts.filter(
  //         (product) => product.price >= minPrice && product.price <= maxPrice
  //       );
  //     }
  //   }

  //   setProducts(filteredProducts);
  // };

  // useEffect(() => {
  //   applyFilters();
  // }, [filterState]);






  // clear the filters
  const clearFilters = () => {
    setFilteredState({
      category: 'all',
      color: 'all',
      priceRange: '',
    });
  };


  if (isLoading) return <div>Loading....</div>
  if (error) return <div>Error loading products</div>

  const startProduct = (currentPage - 1) * productsPerPage + 1;
  const endProduct = startProduct + products.length - 1;

  return (
    <>
      <section className="section__container bg-pink-100">
        <h2 className="section__header capitalize">Shop Page</h2>
        <p className="section__subheader">
          Discover the Picks: Evaluate your Style with our collection of
          Trending Fashion Products...
        </p>
      </section>

      <section className="section__container">
        <div className="flex flex-col md:flex-row md:gap-12 gap-8">
          {/* left side */}
          <ShopFiltering
            filter={filter}
            filterState={filterState}
            setFilteredState={setFilteredState}
            clearFilters={clearFilters}
          />

          {/* right side */}
          <div>
            <h3 className="text-xl font-medium mb-4">
              {/* Products Available: {products.length} */}
              Showing {startProduct} to {endProduct} of {totalProducts} products
            </h3>
            <ProductCard products={products} />

            {/* pagination control */}
            <div className="mt-6 p-6 flex justify-center items-center gap-3">
              <button
              disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                className="px-5 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition">
                Previous
              </button>
              {[...Array(totalPages)].map((_, index) => {
                const pageNum = index + 1;
                const isActive = currentPage === pageNum;

                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-4 py-2 rounded-md transition font-medium ${isActive
                        ? 'bg-blue-600 text-white shadow-md hover:bg-blue-700'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}>
                    {pageNum}
                  </button>
                );
              })}

              <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                className="px-5 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ShopPage;
