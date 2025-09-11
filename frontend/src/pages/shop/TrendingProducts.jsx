// import React, { useState } from 'react'
// import ProductCard from './ProductCard'
// import products from '../../data/products.json'

// const TrendingProducts = () => {
//     const [visibleProducts, setVisibleProducts] = useState(8);

//     const loadMoreProducts = () => {
//         setVisibleProducts(prevCount => prevCount + 4 )
//     }

//   return (
//     <section className='section__container product__container  '>
//         <h2 className='section__header'>Trending Products</h2>
//         <p className='section__subheader '>
//             Lorem ipsum dolor sit amet, consectetur adipisicing elit. Soluta
//              illum quae, harum eligendi a ex doloremque dignissimos. 
//         </p>
        
//         {/* Product cards */}
//         <div className='mt-12'>
//           <ProductCard products={products.slice(0, visibleProducts)}  />
//         </div>
//         {/* load more button */}
//         <div className='product__btn'>
//           {
//             visibleProducts < products.length && (
//               <button className='btn' onClick={loadMoreProducts}>Load More</button>
//             )
//           }

//         </div>
//     </section>
//   )
// }

// export default TrendingProducts



import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { useFetchAllProductsQuery } from '../../redux/features/products/productsApi';

const TrendingProducts = () => {
  const [visibleProducts, setVisibleProducts] = useState("8");

  const { data: { products = [] } = {}, isLoading, error } = useFetchAllProductsQuery({
    page: 1,
    limit: 100, 
  });

  const loadMoreProducts = () => {
    setVisibleProducts((prev) => prev + 4);
  };

  if (isLoading) return <div>Loading trending products...</div>;
  if (error) return <div className="text-red-500">Failed to load products.</div>;

  const trendingProducts = products.slice(0, visibleProducts);

  return (
    <section className="section__container product__container">
      <h2 className="section__header">Trending Products</h2>
      <p className="section__subheader">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Soluta illum quae,
        harum eligendi a ex doloremque dignissimos.
      </p>

      {/* Product cards */}
      <div className="mt-12">
        <ProductCard products={trendingProducts} />
      </div>

      {/* Load more button */}
      {visibleProducts < products.length && (
        <div className="product__btn">
          <button className="btn" onClick={loadMoreProducts}>
            Load More
          </button>
        </div>
      )}
    </section>
  );
};

export default TrendingProducts;

