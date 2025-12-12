import { FaShoppingCart } from "react-icons/fa";
import Fooddata from "../data/Fooddata";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { toast } from "react-toastify";

AOS.init();
import { addToCart } from "../utils/CartUtils";

const PopularPicks = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className=" max-w-7xl mx-auto px-6">
        <h2
          data-aos="fade-up"
          className="text-3xl font-bold text-center mb-8 relative inline-block w-full"
        >
          Popular Picks
          <span className="block h-1 w-16 bg-yellow-500 mx-auto mt-2 rounded"></span>
        </h2>

        <div data-aos="fade-right" className="max-w-10xl mx-auto">
          <Swiper
            modules={[Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            navigation={{
              nextEl: ".swiper-button-next",
              prevEl: ".swiper-button-prev",
            }}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="relative px-4"
          >
            {Fooddata.map((item, idx) => (
              <SwiperSlide key={idx}>
                <div
                  data-aos="fade-up"
                  className=" group flex flex-col items-center cursor-pointer"
                >
                  <Link
                    key={item.id}
                    to={`/menu/${item.id}`}
                    className="w-[280px] sm:w-[280px] bg-white shadow-md rounded-2xl  overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-56  transform hover:scale-105 transition duration-500"
                    />

                    <div className="p-6 space-y-2">
                      <h3 className="text-xl font-semibold text-gray-800 ">
                        {item.name}
                      </h3>

                      <div className="mt-auto flex items-center justify-between">
                        <p className="text-xl font-bold text-yellow-500">
                         Rs. {item.price}
                        </p>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            addToCart(item);
                            toast.success("Added to cart!");
                          }}
                          className="p-2 rounded-full hover:bg-yellow-100 transition"
                        >
                          <FaShoppingCart className="text-yellow-500 text-2xl cursor-pointer" />
                        </button>
                      </div>
                    </div>
                  </Link>
                </div>
              </SwiperSlide>
            ))}

            <div className="swiper-button-prev !text-gray-500 !w-7 !h-7 after:!text-lg"></div>
            <div className="swiper-button-next !text-gray-500 !w-7 !h-7 after:!text-lg"></div>
          </Swiper>
        </div>

        <div data-aos="fade-up" className="flex justify-center mt-12">
          <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-2 rounded-full font-semibold">
            <Link to="/menu">View More</Link>
          </button>
        </div>
      </div>
    </section>
  );
};

export default PopularPicks;
