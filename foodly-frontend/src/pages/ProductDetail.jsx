import { useParams, Link } from "react-router-dom";
import MenuData from "../data/Fooddata";
import { FaShoppingCart, FaArrowLeft, FaStar } from "react-icons/fa";
import { addToCart } from "../utils/CartUtils";
import { toast } from "react-toastify";

const ProductDetail = () => {
  const { id } = useParams();
  const product = MenuData.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="pt-36 text-center text-gray-600">
        <p>Product not found.</p>
        <Link to="/menu" className="text-yellow-500 hover:underline mt-4 block">
          Go back to menu
        </Link>
      </div>
    );
  }

  return (
    <section className="pt-36 min-h-screen bg-gray-50 px-6 md:px-20 py-10">
      <div className="max-w-5xl mx-auto bg-white shadow-md rounded-2xl overflow-hidden grid md:grid-cols-2">

        {/* IMAGE */}
        <div className="h-96 md:h-auto">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* DETAILS CARD */}
        <div className="p-8 flex flex-col justify-between">
          <div>
            {/* BACK */}
            <Link
              to="/menu"
              className="text-gray-500 flex items-center mb-3 hover:text-yellow-500"
            >
              <FaArrowLeft className="mr-2" /> Back to Menu
            </Link>

            {/* NAME */}
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {product.name}
            </h1>

            {/* ⭐ RATING */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`${
                      i < Math.round(product.rating)
                        ? "text-yellow-500"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-700 font-medium">
                {product.rating} / 5
              </span>
              <span className="text-sm text-gray-500">
                ({product.reviews.length} reviews)
              </span>
            </div>

            {/* DESCRIPTION */}
            <p className="text-gray-600 mb-4">{product.description}</p>

            {/* PRICE */}
            <p className="text-2xl font-semibold text-yellow-500 mb-6">
              Rs. {product.price}
            </p>

            {/* REVIEW LIST (MOVED INSIDE DETAILS CARD) */}
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">
                Reviews
              </h2>

              {product.reviews.length === 0 ? (
                <p className="text-gray-600 text-sm">No reviews yet.</p>
              ) : (
                <div className="space-y-4">
                  {product.reviews.map((rev, index) => (
                    <div key={index} className="border-b pb-3">
                      <div className="flex justify-between items-center">
                        <h3 className="font-semibold text-gray-800">
                          {rev.user}
                        </h3>
                        <div className="flex text-yellow-500">
                          {[...Array(rev.rating)].map((_, i) => (
                            <FaStar key={i} size={14} />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm mt-1">
                        {rev.comment}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ADD TO CART BUTTON */}
          <button
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
              toast.success("Added to cart!");
            }}
            className="flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-full transition duration-300 shadow-md hover:shadow-lg"
          >
            <FaShoppingCart />
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;
