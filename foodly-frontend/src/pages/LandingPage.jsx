import Banner from "../components/Banner";
import Categories from "../components/Categories";
import Hero from "../components/Hero";
import PopularPicks from "../components/Products";
import Testimonials from "../components/Testimonials";

const LandingPage = () =>{
    return(
        <>
        <Hero/>
        <Categories/>
        <PopularPicks/>
        <Banner/>
        <Testimonials/>
        </>
    )
}

export default LandingPage;