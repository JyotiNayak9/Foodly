import { FaQuoteLeft } from "react-icons/fa";
import user1 from "../assets/images/user1.png"
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
const Testimonials = () => {
  const reviews = [
    {
      name: "Jyoti Nayak",
      role: "Cusotmer",
      text: "The food was absolutely delicious and delivered on time. I love how easy it is to order!",
    },
    {
      name: "Prerana Kafle",
      role: "Customer",
      text: "Amazing variety and quick delivery. The website is so user-friendly and smooth!",
    },
    {
      name: "Shreya Subedi",
      role: "Cusotmer",
      text: "As a customer, I found the platform easy to use and find variety of foods with efficient",
    },
     {
      name: "Shreya Subedi",
      role: "Cusotmer",
      text: "As a customer, I found the platform easy to use and find variety of foods with efficient",
    },
     {
      name: "Shreya Subedi",
      role: "Cusotmer",
      text: "As a customer, I found the platform easy to use and find variety of foods with efficient",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 data-aos = "fade-up" className="text-3xl font-bold mb-12">
          Testimonials
          <span className="block h-1 w-16 bg-yellow-500 mx-auto mt-3 rounded"></span>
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
          1024: { slidesPerView: 4 },
        }}
        className="px-2 "
      >
      
          {reviews.map((review, idx) => (
            <SwiperSlide
              key={idx} >
                <div data-aos = "fade-right" className="bg-white shadow-md mb-2 rounded-xl p-6 hover:shadow-lg transition-transform transform hover:-translate-y-2">
            
              <FaQuoteLeft className="text-yellow-400 text-3xl mb-4 mx-auto" />
              <p className="text-gray-600 mb-6 italic">"{review.text}"</p>
              <div className="flex items-center justify-center gap-4">
                <img
                  src={user1}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-yellow-400"
                />
                <div className="text-left">
                  <h4 className="font-semibold text-gray-800">{review.name}</h4>
                  <p className="text-sm text-gray-500">{review.role}</p>
                </div>
              </div>
            </div>
            </SwiperSlide>
          ))}
          
           <div className="swiper-button-prev  !text-gray-500 !w-7 !h-7 after:!text-lg"></div>
        <div className="swiper-button-next !text-gray-500 !w-7 !h-7 after:!text-lg"></div>
      </Swiper>
        </div>
     
    </section>
  );
};

export default Testimonials;
