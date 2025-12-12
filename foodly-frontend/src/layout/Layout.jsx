import { Outlet } from "react-router-dom";
import Footer from "../common/Footer";
import Header from "../common/Header";
import MovetoTop from "../common/MovetoTop";


const Layout = () => {
    return(
        <>
        <Header/>
        <Outlet/>
        <MovetoTop/>
        <Footer/>
        </>
    )
}
export default Layout;