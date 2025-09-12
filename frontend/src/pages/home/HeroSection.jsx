import React from 'react'

import card1 from '../../assets/card-1.png'
import card2 from '../../assets/card-2.png'
import card3 from '../../assets/card-3.png'



const cards = [
    {
        id:1,
        image:card1,
        trend:'2024 Trend',
        title:' Shirt'
    },
      {
        id:2,
        image:card2,
        trend:'2024 Trend',
        title:' Dresses'
    },  {
        id:3,
        image:card3,
        trend:'2024 Trend',
        title:' Casuals'
    }
]

const HeroSection = () => {
  return (
    <>
   <section className='section__container hero__container '>
    {
        cards.map((card)=>(
            <div key={card.id} className='hero__card'>
                <img src={card.image} alt='' />
                <div className='hero__content'>
                    <p>{card.trend}</p>
                    <h4>{card.title}</h4>
                    <a href='Categories'>Discover More</a>
                </div>
            </div>
        ))
    }
   </section>
   
    </>
    
  )
}

export default HeroSection




// import React, { useState } from 'react';

// import card1 from '../../assets/card-1.png';
// import card2 from '../../assets/card-2.png';
// import card3 from '../../assets/card-3.png';

// // Mock product data
// const allProducts = {
//   'Shirt': ['Formal Shirt', 'Casual Shirt', 'Party Shirt'],
//   'Dresses': ['Evening Dress', 'Summer Dress', 'Cocktail Dress'],
//   'Casuals': ['T-shirt', 'Jeans', 'Sneakers'],
// };

// // Hero cards
// const cards = [
//   {
//     id: 1,
//     image: card1,
//     trend: '2024 Trend',
//     title: 'Shirt',
//   },
//   {
//     id: 2,
//     image: card2,
//     trend: '2024 Trend',
//     title: 'Dresses',
//   },
//   {
//     id: 3,
//     image: card3,
//     trend: '2024 Trend',
//     title: 'Casuals',
//   },
// ];

// const HeroSection = () => {
//   const [selectedCategory, setSelectedCategory] = useState(null);

//   const handleDiscoverClick = (title) => {
//     setSelectedCategory(title);
//   };

//   return (
//     <section className="section__container hero__container">
//       {/* Cards */}
//       {cards.map((card) => (
//         <div key={card.id} className="hero__card">
//           <img src={card.image} alt={card.title} />
//           <div className="hero__content">
//             <p>{card.trend}</p>
//             <h4>{card.title}</h4>
//             <button onClick={() => handleDiscoverClick(card.title)}>
//               Discover More
//             </button>
//           </div>
//         </div>
//       ))}

//       {/* Products Section */}
//       {selectedCategory && (
//         <div className="product__section">
//           <h3>Products in {selectedCategory}</h3>
//           <ul>
//             {allProducts[selectedCategory]?.map((product, index) => (
//               <li key={index}>{product}</li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </section>
//   );
// };

// export default HeroSection;
