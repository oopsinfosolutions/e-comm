import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import CartModel from '../pages/shop/CartModel';

import avatarImg from '../assets/avatar.png';
import {  useLogoutUserMutation } from '../redux/features/auth/authApi';
import { logout } from '../redux/features/auth/authSlice';

const Navbar = () => {
    const products = useSelector((state) => state.cart.products);
    const [isCartopen, setisCartopen] = useState(false);
    const handleCartToggle = () => {
        setisCartopen(!isCartopen)
    }

    //show user it logged in
    const dispatch = useDispatch(); 
    const {user} = useSelector((state)=>state.auth);
    const [logoutUser] = useLogoutUserMutation ();
    const navigate =useNavigate();

    // dropdowm menus
    const [isDropDownOpen, setisDropDownOpen] = useState(false);
    const handDropDownToggle = () => {
        setisDropDownOpen(!isDropDownOpen)
    }

    // admin dropdown menus
    const adminDropDownMenus = [
        {label: "Admin-Dashboard"},
        {label: "Add product", path: "/Add-new-product"},
        {label: "All-product", path: "/All-product"},
        {label:"All-users", path:"/All-Users"}
    ]

    // user dropdown menu
     const userDropDownMenus = [
        {label: "Dashboard", path: "/dashboard"},
        {label: "Profile", path: "/dashboard/profile"},
        // {label: "Payments", path: "/dashboard/payments"},
          {label: "order", path: "OrderPage"}
        
    ]
    
    const dropdowmMenus = user?.role === 'admin' ? [...adminDropDownMenus] : [...userDropDownMenus]

    const handleLogout =  async () => {
      try {
        await logoutUser().unwrap();
        dispatch(logout())
        navigate('/')
      } catch (error) {
        console.error("Failed to log out", error)
      }
    }

  return (
    <>
  <header className='fixed-nav-bar w-nav'>
   {/* <header className='fixed-nav-bar w-full bg-white shadow-md fixed top-0 z-50'> */}

    {/* <nav className='max-w-screen-2xl mx-auto px-4 flex justify-between items-center'> */}
     <nav className='max-w-screen-2xl mx-auto px-4 flex justify-between items-center h-16'>
        

        <ul className='nav__links'>
            <li className='link'><Link to="/">Home</Link></li>
            <li className='link'><Link to="/shop">Shop</Link></li>
            <li className='link'><Link to="/pages">Pages</Link></li>
            <li className='link'><Link to="/Contect">Contect</Link></li>
        </ul>

         {/* logo  */}
        
        <div className='nav__logo'>
            <Link to="/"><span></span></Link>
        </div>

        {/* nav icons */}
        <div className='nav__icons relative'>
            <span>
                <Link to="search">
                <i className="ri-search-line"></i>
                </Link>
            </span>
            <span>
                <button onClick={handleCartToggle} className='hover:text-red-500'>
                    <i className="ri-shopping-bag-line"></i>
                     <sup className="w-4 h-4 text-xs inline-block text-white bg-red-500 rounded-full 
                     flex items-center justify-center">{products.reduce((acc, item) => acc + item.quantity, 0)}
</sup>

                </button>
            </span>
            <span>
                {
                   user && user ? (<>
                   <img
                   onClick={handDropDownToggle}
                    src={user?.profileImage || avatarImg} alt=""  className='size-6 rounded-full cursor-pointer'/>

                    {
                        isDropDownOpen && (
                            <div className='absolute right-0 mt-3 p-4 w-60 bg-white border border-gray-200 rounded-lg shadow-lg z-50'>
                                <ul className='font-medium space-y-6 p-2 '>
                                    {dropdowmMenus.map((menu, index) => (
                                        <li key={index}>
                                           <Link
                                           onClick={() => setisDropDownOpen(false)}
                                            className='dropdown-items' to={menu.path}>{menu.label}</Link>
                                        </li>
                                    ))}
                                    <li><Link onClick={handleLogout} className='dropdown-items'>Logout</Link></li>
                                </ul>
                            </div>
                        )
                    }
                   
                   </>) : ( <Link to="login">
                <i className="ri-user-line"></i>
                </Link>)
                }
               
            </span>
        </div>
    </nav>

    {
        isCartopen  &&  
        <CartModel products={products} isOpen={isCartopen} onClose={handleCartToggle}/>   //cartmodel in    pages/shop
    }
  </header>
  </>
  )
}

export default Navbar

