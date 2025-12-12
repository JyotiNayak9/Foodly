import { useState } from "react";
import logo from "../assets/images/foodly1.png";
import { Search, Menu as MenuIcon, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import products from "../data/Fooddata";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const navigate = useNavigate();

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleProductClick = (id) => {
    navigate(`/menu/${id}`);
    setSearchQuery("");
    setShowSuggestions(false);
  };

  return (
    <>
      <nav className="bg-primary shadow-md px-4 py-2 w-full fixed top-0 left-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/">
            <img src={logo} className="w-12 md:w-20" />
          </Link>

          <div className="hidden md:block flex-1 mx-10 relative">
            <div className="relative w-full max-w-md mx-auto">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(e.target.value.length > 0);
                }}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                onFocus={() => searchQuery && setShowSuggestions(true)}
                placeholder="Search..."
                className="w-full pl-3 pr-10 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-logo"
              />
              <button className="absolute inset-y-0 right-3 flex items-center text-gray-600">
                <Search size={18} />
              </button>

              {showSuggestions && filteredProducts.length > 0 && (
                <ul className="absolute w-full bg-white shadow-lg rounded-lg mt-2 max-h-60 overflow-y-auto z-50">
                  {filteredProducts.map((item) => (
                    <li
                      key={item.id}
                      onMouseDown={() => handleProductClick(item.id)}
                      className="flex items-center gap-3 p-2 hover:bg-gray-100 cursor-pointer"
                    >
                      <img src={item.image} className="w-10 h-10 rounded-md" />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="hover:text-yellow-500">
              Home
            </Link>
            <Link to="/menu" className="hover:text-yellow-500">
              Menu
            </Link>
            <Link to="/about" className="hover:text-yellow-500">
              About
            </Link>
            <Link to="/blogs" className="hover:text-yellow-500">
              Blogs
            </Link>
            <Link to="/contact" className="hover:text-yellow-500">
              Contact
            </Link>

            <Link to="/cart">
              <FaShoppingCart className="text-xl hover:text-yellow-500" />
            </Link>
            <Link to="/login">
              <FaUser className="text-xl hover:text-yellow-500" />
            </Link>
          </div>

          <button
            className="md:hidden text-3xl text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <MenuIcon />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden bg-white p-4 mt-2 shadow-lg space-y-3 rounded-lg">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(e.target.value.length > 0);
              }}
              placeholder="Search..."
              className="w-full pl-3 pr-10 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-logo"
            />

            {showSuggestions && filteredProducts.length > 0 && (
              <ul className="bg-white border rounded-lg max-h-60 overflow-y-auto">
                {filteredProducts.map((item) => (
                  <li
                    key={item.id}
                    onClick={() => handleProductClick(item.id)}
                    className="flex items-center gap-3 p-2 hover:bg-gray-100 cursor-pointer"
                  >
                    <img src={item.image} className="w-10 h-10 rounded-md" />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            )}

            <Link to="/" className="block hover:text-yellow-500">
              Home
            </Link>
            <Link to="/menu" className="block hover:text-yellow-500">
              Menu
            </Link>
            <Link to="/about" className="block hover:text-yellow-500">
              About
            </Link>
            <Link to="/blogs" className="block hover:text-yellow-500">
              Blogs
            </Link>
            <Link to="/contact" className="block hover:text-yellow-500">
              Contact
            </Link>

            <Link to="/cart" className="block hover:text-yellow-500">
              Cart
            </Link>
            <Link to="/login" className="block hover:text-yellow-500">
              Login
            </Link>
          </div>
        )}
      </nav>
    </>
  );
};

export default Header;
