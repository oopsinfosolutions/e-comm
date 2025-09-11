import React from 'react'
import { Link } from 'react-router-dom'
import RatingStars from '../../components/RatingStars'
import {useDispatch} from 'react-redux'
import { addToCart } from '../../redux/features/cart/cartSlice'

const ProductCard = ({products}) => {
  
   const dispatch = useDispatch();

const handleAddToCart = (product) => {

  dispatch(addToCart(product));
console.log("Added to cart:",{
     id: product._id,
      name: product.name,
     price: product.price,
      quantity: product.quantity || 1,

})
  };


// const dispatch = useDispatch();

//   const handleAddToCart = (product) => {
//     if (!product || !product._id) {
//       console.log("Invalid product data:", product);
//       return;
//     }

//     dispatch(addToCart(product));
//     console.log("Added to cart:", {
//       id: product._id,
//       name: product.name,
//       price: product.price,
//       quantity: product.quantity || 1,
//     });
//   };


  return (
    <>
    <section className='py-4 '>
        <div className='container mx-auto px-4 md:px-8'>

    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8'>
     {
        products.map((product, index) => (
                <div key={index} className='product__card bg-white rounded-lg  overflow-hidden hover:shadow-xl  duration-300'>
                          {/* <div key={index} className='product__card bg-white rounded-lg  overflow-hidden  duration-300'> */}
                <div className='relative'>
                    <Link to={`/shop/${product._id}`}>
                    <img src={product.image} alt="product image" className='max-h-96 md:h-64
                    w-full object-cover hover:scale-105 transition-all duration-300' />
                    </Link>
                    <div className='hover:block absolute top-3 right-3'>
                        <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart(product)
                        }}>
                            <i className="ri-shopping-cart-2-line bg-red-500 p-1.5 text-white
                            hover:bg-red-700" ></i>
                        </button>
                    </div>
                </div>
                {/* product description */}
                <div className='product__card__content'>
                    <h4>{product.name}</h4>
                    <p>${product.price} {product.oldPrice ? <s>${product?.oldPrice}</s> :null}</p>

                    <RatingStars rating={product.rating}/>
                </div>
                
            </div>
        ))}
    </div>
    </div>
    </section>
    </>
  )
}

export default ProductCard


// 
