
import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/home/Home";
import CategoryPage from "../pages/category/CategoryPage";
import Search from "../pages/search/Search";
import ShopPage from "../pages/shop/ShopPage";
import SingleProduct from "../pages/shop/productDetails/SingleProduct";
import Login from "../components/Login";
import Register from "../components/Register";
import AddProducts from "../components/forAdmin/AddProducts";
import AllProduct from "../components/forAdmin/allProduct";
import Updateproduct from "../components/forAdmin/Updateproduct";
 
import OrderPage from "../components/dashboard/OrderPage";
import Users from "../components/forAdmin/Users";



const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    children:[
           { path:"/", element:<Home/>},
           { path:"categories/:categoryName", element:<CategoryPage/>},
           { path:"/search", element:<Search/>  },
           { path:"/shop", element:<ShopPage/>  },
           { path:"/shop/:id",  element:<SingleProduct/> },
           


    ]
  },
  {
    path:"/login", element:<Login/>
  },
  {
      path:"/register", element:<Register/>
  },
     { path:"/Add-new-product",  element:<AddProducts/> },
     {path:"/All-product", element:<AllProduct/>},
     {path:"/update-product/:id", element:<Updateproduct/>},
     { path:"/OrderPage", element:<OrderPage /> },
     {path:"/All-Users", element:<Users/>}
     
]);

export default router;
