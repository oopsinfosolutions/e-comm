import React from 'react'
import { Link, useParams } from 'react-router-dom';
import RatingStars from '../../../components/RatingStars';
import { useDispatch } from 'react-redux';
import {  useFetchProductByIdQuery } from '../../../redux/features/products/productsApi';
import { addToCart } from '../../../redux/features/cart/cartSlice'; // adjust path as needed


const SingleProduct = () => {
    const {id} = useParams();
    // console.log(id)

    const dispatch = useDispatch();
    const {data, error, isLoading} = useFetchProductByIdQuery(id);
   
    const SingleProduct = data?.product || {};
    const productReviews = data?.reviews || [];

    const handleAddToCart = () => {
  dispatch(addToCart(SingleProduct));
};

    
    if(isLoading) return <p>Loading...</p>
    if(error) return <p>Error loading product details</p>

  return (
    <>
      <section className="section__container bg-pink-100">
        <h2 className="section__header capitalize">Single Product page</h2>
       <div className='section__subheader space-x-2'>
        <span className='hover:bg-red-400'><Link to="/">Home</Link> </span>
        <i className='ri-arrow-right-s-line'></i>

        <span className='hover:bg-red-400'><Link to="/shop">Shop</Link> </span>
        <i className='ri-arrow-right-s-line'></i>

        <span className='hover:bg-red-400'>{SingleProduct.name}</span>
       
       </div>
      </section>

      <section className='section__container mt-8'>
        <div className='flex flex-col items-center md:flex-row gap-8'>
            {/* product image */}
           
            <div className='md:w-1/2 w-full'>
                <img src={SingleProduct?.image} alt=""  
                 className="rounded-md w-full h-auto"
                />
            </div>
            <div className='md:w-1/2 w-full'>
              <h3 className='text-2xl font-semibold mb-4'> {SingleProduct.name}</h3>
              <p className='text-xl text-red-500 mb-4'> ${SingleProduct.price}
                 {SingleProduct?.oldPrice && <s>${SingleProduct?.oldPrice}</s>}
                 </p>
              <p className='text-gray-700 mb-4'>{SingleProduct?.description}</p>

              {/* additional product info */}
              <div className=' flex flex-col space-y-2'>
                <p><strong>Category</strong> {SingleProduct?.category}</p>
                <p><strong>color</strong>  {SingleProduct?.color}</p>
                <div className='flex gap-1 items-center'>
                    <strong>Rating</strong>
                    <RatingStars rating={SingleProduct?.rating}/>
                </div>
                
              </div>
              <button   className='mt-6 px-6 bg-red-600 text-white rounded-md'
  onClick={handleAddToCart}
>
                Add to Cart
              </button>
            </div>
        </div>
      </section>

      {/* revies display */}
      <section className='section__ container mt-8'>
       
      </section>
    </>
    
  )
}

export default SingleProduct;