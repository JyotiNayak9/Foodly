
import burger from "../assets/images/burger.jpg";
import pizza from "../assets/images/pizza.jpg";
import icecream from "../assets/images/icecream.jpg";
import cake from "../assets/images/cake.jpg";

const MenuData = [
  { 
    id: 1, 
    name: "Cheese Burger", 
    price: "250", 
    category: "Popular", 
    image: burger,
    description: "Our signature cheese burger features a juicy grilled beef patty layered with perfectly melted cheddar cheese, crisp lettuce, fresh tomatoes, and our creamy special sauce. All of this goodness is served inside a soft, lightly toasted bun that adds the perfect balance of crunch and softness in every bite."
  },

  { 
    id: 2, 
    name: "Margherita Pizza", 
    price: "350", 
    category: "Popular", 
    image: pizza,
    description: "This classic Margherita pizza is made with a thin, crispy crust topped with rich tomato sauce, gooey mozzarella cheese, and fresh basil leaves. Baked to perfection, it delivers a simple yet satisfying flavor that highlights the beauty of traditional Italian-style pizza."
  },

  { 
    id: 3, 
    name: "Spring Rolls", 
    price: "200", 
    category: "Snacks and sides", 
    image: burger,
    description: "Our spring rolls are golden, crispy on the outside and filled with a flavorful mix of fresh vegetables and mild spices on the inside. Fried to perfection, they offer the perfect crunch with every bite and are served hot with a delicious dipping sauce for extra flavor."
  },

  { 
    id: 4, 
    name: "Grilled Chicken", 
    price: "480", 
    category: "Light meals", 
    image: cake,
    description: "This grilled chicken dish features tender chicken breast marinated in a blend of house spices and herbs, then grilled to lock in its juicy flavor. Lightly smoky, perfectly seasoned, and served hot, it’s a healthy yet satisfying meal option for any time of the day."
  },

  { 
    id: 5, 
    name: "Chocolate Cake", 
    price: "300", 
    category: "Bakery & Desserts", 
    image: cake,
    description: "Our chocolate cake is made with rich cocoa and soft, moist chocolate sponge layers, generously coated with smooth and creamy chocolate frosting. Every bite melts in your mouth and delivers deep chocolate flavor, making it the perfect dessert for true chocolate lovers."
  },

  { 
    id: 6, 
    name: "Vanilla Ice Cream", 
    price: "180", 
    category: "Bakery & Desserts", 
    image: icecream,
    description: "This vanilla ice cream is smooth, rich, and creamy, made with real milk and natural vanilla flavor. Its light sweetness and creamy texture make it the perfect refreshing treat on a warm day or the ideal pairing with cakes and desserts."
  },

  { 
    id: 7, 
    name: "Lemon Iced Tea", 
    price: "150", 
    category: "Drinks", 
    image: burger,
    description: "Our lemon iced tea is freshly brewed and perfectly chilled, blended with natural lemon juice and just the right amount of sweetness. Refreshing, light, and flavorful, it’s the perfect drink to cool down and complement any meal."
  },

  { 
    id: 8, 
    name: "Family Combo", 
    price: "800", 
    category: "Special Combos", 
    image: pizza,
    description: "The family combo is a complete meal deal designed for sharing and enjoying together. It includes burgers, a large pizza, crispy fries, and refreshing drinks, offering great variety and value in one delicious package for the whole family."
  },
];


export default MenuData;
