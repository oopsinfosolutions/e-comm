import React from 'react'
import { Link } from 'react-router-dom'
import BannerImg from "../../assets/header.png";


const Banner = () => {
  return (
    
    <div className='section__container header__container '>
        <div className='header__content  z-30 '>
            <h4 className='uppercase'>Up to 20% Discount on</h4>
            <h1>Fashion</h1>
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ad 
                earum molestiae minima temporibus magnam. Quaerat, labore doloribus. 
                Nam incidunt, optio at qui repellat nisi ullam beatae magni, magnam officia sit?
                </p>
                <button className='btn'>
                    <Link to='/Shop'>EXPLORE NOW</Link>
                </button>
        </div>
      <div className='header__image'>
        <img src={BannerImg} alt='' />
      </div>
    </div>
  )
}

export default Banner
