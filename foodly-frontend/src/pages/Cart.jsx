import { Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import burger from "../assets/images/burger.jpg";
import cake from "../assets/images/cake.jpg";
import { getCart, saveCart, clearCartLS } from "../utils/CartUtils";

const CartPage = () => {
  // const [cartItems, setCartItems] = useState([
   
  //     { id: 1, name: "Cheese Burger", price: "250", quantity: 2, image: burger },
  //    { id: 5, name: "Chocolate Cake", price: "300", quantity:3, image: cake },
   
  // ]);
  const [cartItems, setCartItems] = useState(getCart());


  const DELIVERY_CHARGE = 50;

const increaseQty = (id) => {
  const updated = cartItems.map((item) =>
    item.id === id ? { ...item, quantity: item.quantity + 1 } : item
  );
  setCartItems(updated);
  saveCart(updated);
};


  const decreaseQty = (id) => {
  const updated = cartItems
    .map((item) =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
  setCartItems(updated);
  saveCart(updated);
};


const removeItem = (id) => {
  const updated = cartItems.filter((item) => item.id !== id);
  setCartItems(updated);
  saveCart(updated);
};

const clearCart = () => {
  setCartItems([]);
  clearCartLS();
};


const subtotal = cartItems.reduce(
  (total, item) => total + Number(item.price) * item.quantity,
  0
);


  const total = subtotal ;

  return (
    <section className="min-h-screen bg-gray-100 pt-32 pb-20 px-6 md:px-20">
<h2 className="text-center text-4xl md:text-5xl p-2 font-bold text-gray-600 mb-3">
          Your<span className="text-yellow-500"> Cart</span>
        </h2>
      <div className="grid md:grid-cols-3 gap-10 p-10">

        <div className="md:col-span-2 bg-white rounded-xl shadow-md p-6">
          {cartItems.length === 0 ? (
            <p className="text-gray-600 text-center py-10 text-lg">
              Your cart is empty.
            </p>
          ) : (
            <>
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between border-b py-5"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-700">
                        {item.name}
                      </h3>
                      <p className="text-gray-500">Rs. {item.price}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="p-1 bg-gray-200 hover:bg-gray-300 rounded-full"
                    >
                      <Minus size={16} />
                    </button>

                    <span className="font-medium text-gray-700">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="p-1 bg-gray-200 hover:bg-gray-300 rounded-full"
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 hover:text-red-600"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}

              <button
                onClick={clearCart}
                className="w-full mt-6 bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-medium"
              >
                Clear Cart
              </button>
            </>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 h-fit sticky top-36">
          <h3 className="text-xl font-semibold text-gray-700 mb-6">Order Summary</h3>

          <div className="flex justify-between mb-4">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium">Rs. {subtotal}</span>
          </div>

         

          <hr className="my-4" />

          <div className="flex justify-between text-lg font-bold text-gray-700 mb-6">
            <span>Total</span>
            <span>Rs. {total}</span>
          </div>

          <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </section>
  );
};

export default CartPage;
