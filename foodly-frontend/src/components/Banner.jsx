import { Link } from "react-router-dom";
import bannerImg from "../assets/images/banner.jpg"; 

const Banner = () => {
  return (
    <section data-aos="zoom-in" data-aos-duration="1500"
      className="relative h-[200px] md:h-[300px] w-full flex items-center justify-center text-center my-20"
      style={{
        backgroundImage: `url(${bannerImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 text-white px-4 sm:px-6 md:px-12 max-w-3xl">
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-3 md:mb-4 leading-snug">
          Festive <span className="text-yellow-400">Offer</span> !!!
        </h1>
   
         <p className="text-sm sm:text-base md:text-xl mb-4 md:mb-6">
          Get <span className="text-yellow-400 font-bold text-3xl"> 20%</span> Off on All Orders Above Rs.500. Use Code: <span className="text-yellow-400 font-bold text-2xl"> FESTIVE20</span>  
        </p>

       <button  className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-2 rounded-full font-semibold">
            <Link to="/menu">View More</Link>
          </button>
      </div>
    </section>
  );
};

export default Banner;
