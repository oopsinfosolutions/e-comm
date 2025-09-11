import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import products from '../../data/products.json'
import ProductCard from '../shop/ProductCard';


const CategoryPage = () => {
  const {categoryName} = useParams();
  // console.log(categoryName)
  const [filteredProducts, setFilteredProducts] =useState([]);

  useEffect(() =>{
    const filtered =products.filter((products) => products.category ===categoryName.toLowerCase
  ());

  setFilteredProducts(filtered);
  }, [categoryName])

  useEffect(()=>{
    window.scrollTo(0,0)
  })
  return (
   <>
   <section className='section__container bg-pink-100'>
    <h2 className='section__header capitalize'>{categoryName}</h2>
    <p className='section__subheader'>Browse a diverse range of categories, from chic 
      dresses of verstile accessories. Elevate your style today!
    </p>
   </section>

   {/* product card */}
   <div className='section__container'>
    <ProductCard products={filteredProducts}/>
   </div>
   </>
  )
}

export default CategoryPage