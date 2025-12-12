import { useEffect, useState } from "react";
import CategoryData from "../data/CategoryData";
import MenuData from "../data/Fooddata";
import { useLocation, Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

const Menu = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const catURL = params.get("category");

  const [selectedCategory, setSelectedCategory] = useState(catURL || "All");

  useEffect(() => {
    if (catURL) {
      setSelectedCategory(catURL);
    }
  }, [catURL]);

  const filteredMenu =
    selectedCategory === "All"
      ? MenuData
      : MenuData.filter((item) => item.category === selectedCategory);

  return (
    <section className="pt-36 min-h-screen py-20 px-6 md:px-12 bg-gray-50">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-600 mb-3">
          Explore Our <span className="text-yellow-500">Menu</span>
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-12">
        <button
          className={`px-5 py-2 rounded-full font-medium transition-all ${
            selectedCategory === "All"
              ? "bg-yellow-500 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-yellow-100"
          }`}
          onClick={() => setSelectedCategory("All")}
        >
          All
        </button>
        {CategoryData.map((cat) => (
          <button
            key={cat.id}
            className={`px-5 py-2 rounded-full font-medium transition-all ${
              selectedCategory === cat.name
                ? "bg-yellow-500 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-yellow-100"
            }`}
            onClick={() => setSelectedCategory(cat.name)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="max-w-6xl mx-auto grid gap-6 sm:grid-cols-2 md:grid-cols-3 place-items-center">
        {filteredMenu.map((item) => (
          <Link
            key={item.id}
            to={`/menu/${item.id}`}
            className="w-[280px] sm:w-[300px] bg-white shadow-md rounded-2xl overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl flex flex-col"
          >
            <div className="w-full h-48 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
            <div className="p-4 flex flex-col flex-grow justify-between">
              <h3 className="text-lg font-semibold text-gray-800 mb-2 text-center">
                {item.name}
              </h3>
              <div className="flex items-center justify-between mt-auto">
                <p className="text-lg font-bold text-yellow-500">Rs. {item.price}</p>
                <button className="p-2 rounded-full hover:bg-yellow-100 transition">
                  <FaShoppingCart className="text-yellow-500 text-xl cursor-pointer" />
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Menu;
