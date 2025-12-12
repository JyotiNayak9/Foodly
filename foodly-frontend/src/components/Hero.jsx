import { Link } from "react-router-dom";
import hero from "../assets/images/hero3.jpg";
const Hero = () => {
  return (
    <section
      className="relative w-full h-[80vh] sm:h-[85vh] lg:h-[90vh] pt-24 overflow-hidden
      flex flex-col items-center justify-center text-white text-center"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center brightness-75"
        style={{
          backgroundImage: `url(${hero})`,
            
        }}
      ></div>

      {/* Floating Food Icons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {["🍕", "🍔", "🍣", "🍜", "🥗", "🍩", "🍟"].map((icon, index) => (
          <span
            key={index}
            className="absolute text-6xl animate-float opacity-100"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${index * 0.7}s`,
            }}
          >
            {icon}
          </span>
        ))}
      </div>

      {/* Text Content */}
      <div className="relative z-10">
        <h1 data-aos="fade-up" className="text-4xl sm:text-5xl lg:text-6xl font-bold drop-shadow-xl">
          Delicious Food, Delivered to You
        </h1>
        <p data-aos="fade-up" className="mt-4 text-lg sm:text-xl drop-shadow-md">
          Cravings? We’ve got you covered.
        </p>
        <Link to={"/menu"}>
        <button className="mt-6 bg-yellow-400 hover:bg-yellow-500 text-black px-7 py-3 rounded-full font-semibold shadow-lg">
          Order Now
        </button>
        </Link>
      </div>
    </section>
  );
};

export default Hero;
