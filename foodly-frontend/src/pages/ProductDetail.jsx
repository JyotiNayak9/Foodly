import { useParams, Link } from "react-router-dom";
import MenuData from "../data/Fooddata";
import { FaShoppingCart, FaArrowLeft } from "react-icons/fa";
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
        <div className="h-96 md:h-auto">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-8 flex flex-col justify-between">
          <div>
            <Link
              to="/menu"
              className="text-gray-500 flex items-center mb-3 hover:text-yellow-500"
            >
              <FaArrowLeft className="mr-2" /> Back to Menu
            </Link>

            <h1 className="text-3xl font-bold text-gray-800 mb-3">
              {product.name}
            </h1>
            <p className="text-gray-600 mb-4">{product.description}</p>
            <p className="text-2xl font-semibold text-yellow-500 mb-6">
              Rs. {product.price}
            </p>
          </div>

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
