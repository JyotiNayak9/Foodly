import aboutImg from "../assets/images/about.jpg";
import { CheckCircle } from "lucide-react";

const AboutUs = () => {
  return (
    <>
      <section className="  pt-36  py-16 px-6 md:px-20">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 data-aos="fade-down" className="text-4xl md:text-5xl font-bold text-gray-600 mb-4">
            About <span className="text-yellow-500">Foodly</span>
          </h2>
          <p data-aos="fade-up" className="text-gray-600 leading-relaxed">
            We believe great food brings people together. Our mission is to make
            ordering food easy, fast, and enjoyable — delivering happiness right
            to your doorstep.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div  data-aos="fade-left" data-aos-duration="1500" className="relative group">
            <img
              src={aboutImg}
              alt="Delicious food table"
              className="rounded-2xl shadow-lg transform transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-yellow-500 opacity-10 rounded-2xl group-hover:opacity-0 transition duration-300" />
          </div>

          <div data-aos="fade-up" data-aos-duration="1000" className="space-y-6">
            <h3  className="text-2xl md:text-3xl font-semibold text-gray-600">
              Why Choose <span className="text-yellow-500">Us?</span>
            </h3>
            <p className="text-gray-600 leading-relaxed">
              We partner with the best local restaurants to bring you a variety
              of delicious meals. From burgers and pizzas to healthy options, we
              have something for everyone.
            </p>

            <ul className="space-y-4">
              {[
                "Fast & reliable delivery",
                "Wide range of cuisines",
                "Fresh & quality ingredients",
                "24/7 customer support",
              ].map((item, index) => (
                <li data-aos = "fade-right" data-aos-duration="3000" key={index} className="flex items-center text-gray-700">
                  <CheckCircle className="text-yellow-500 mr-3" size={22} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div data-aos="fade-up" className="text-center mt-16">
          <p className="text-gray-700 mb-4 text-lg">
            Join thousands of happy customers enjoying delicious food daily.
          </p>
          <a
            href="/menu"
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-8 py-3 rounded-full transition duration-300 shadow-md hover:shadow-lg"
          >
            Explore Our Menu
          </a>
        </div>
      </section>
    </>
  );
};

export default AboutUs;
