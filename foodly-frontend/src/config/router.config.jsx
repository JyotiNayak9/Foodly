
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Layout from "../layout/Layout"
import Menu from "../pages/menu"
import Contact from "../pages/contact"
import LandingPage from "../pages/landingPage"
import Faqs from "../pages/Faqs"
import About from "../pages/About"
import Login from "../pages/Login"
import Blogs from "../pages/Blogs"
import BlogDetails from "../pages/Blogdetails"
import ProductDetail from "../pages/ProductDetail"
import CartPage from "../pages/Cart"
import NotFoundError from "../pages/Error";
import RegisterPage from "../pages/Register";

const RouterConfig = () => {
    return(
        <>
        <BrowserRouter>
            <ToastContainer position="top-right" autoClose={2000} />
        <Routes>
  
 
            <Route path="/" element={<Layout/>}>
                <Route index element={<LandingPage/>}/>
                <Route path="menu" element={<Menu/>}/>
                <Route path="/menu/:id" element={<ProductDetail />} />
                <Route path="contact" element={<Contact/>}/>
                <Route path="/faqs" element={<Faqs/>}/>
                <Route path="/about" element={<About/>}/>
                <Route path="/login" element={<Login/>}/>
                <Route path="/blogs" element={<Blogs/>}/>
                <Route path="cart" element={<CartPage/>}/>
                <Route path="register" element={<RegisterPage/>}/>

                <Route path="/blogs/:id" element={<BlogDetails/>}/>
                <Route path="*" element={<NotFoundError url="/" label="Go to Home"/>}/>
            </Route>

        </Routes>
        </BrowserRouter>
        </>
    )
}

export default RouterConfig