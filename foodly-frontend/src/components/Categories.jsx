import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import CategoryData from "../data/CategoryData";
import { Link, useLocation } from "react-router-dom";

const Categories = () => {
    
  return (
    <section  className="py-12 max-w-7xl mx-auto px-6">
      <h2 data-aos="fade-up" className="text-3xl font-bold text-center mb-8">
        Categories
        <span className="block h-1 w-16 bg-yellow-500 mx-auto mt-2 rounded"></span>
      </h2>

      <Swiper
        modules={[Navigation]}
        spaceBetween={24}
        slidesPerView={2}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        breakpoints={{
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}
        className="px-2"
      >
        {CategoryData.map((cat, idx) => (
          <SwiperSlide key={idx}>
            <div data-aos="fade-right"  className="group flex flex-col items-center cursor-pointer">
                <Link to={`/menu?category=${cat.name}`}>

              <div className="overflow-hidden rounded-lg shadow-md">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-36 w-36 object-cover rounded-lg  duration-300 hover:scale-110"
                />
              </div>
              <p className="mt-3 text-lg font-medium text-gray-700 group-hover:text-yellow-500 transition-colors">
                {cat.name}
              </p>
              </Link>
            </div>
          </SwiperSlide>
        ))}
        <div className="swiper-button-prev !text-gray-500 !w-7 !h-7 after:!text-lg"></div>
        <div className="swiper-button-next !text-gray-500 !w-7 !h-7 after:!text-lg"></div>
      </Swiper>
    </section>
  );
};

export default Categories;
