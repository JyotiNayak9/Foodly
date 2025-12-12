import burger from "../assets/images/burger.jpg";
import pizza from "../assets/images/pizza.jpg";
import icecream from "../assets/images/icecream.jpg";
import cake from "../assets/images/cake.jpg";

const MenuData = [
  { 
    id: 1, 
    name: "Cheese Burger", 
    price: 250, 
    category: "Popular", 
    image: burger,
    description: "Our signature cheese burger features a juicy grilled beef patty layered with perfectly melted cheddar cheese, crisp lettuce, fresh tomatoes, and our creamy special sauce. Served inside a soft toasted bun.",
    rating: 4.6,
    reviews: [
      { user: "Aayush", rating: 5, comment: "One of the best burgers I've ever had!", date: "2025-01-02" },
      { user: "Sita", rating: 4, comment: "Really good but a little salty.", date: "2025-01-05" }
    ]
  },

  { 
    id: 2, 
    name: "Margherita Pizza", 
    price: 350, 
    category: "Popular", 
    image: pizza,
    description: "Classic thin-crust Margherita topped with rich tomato sauce, mozzarella cheese, and fresh basil leaves. Simple, authentic, and delicious.",
    rating: 4.8,
    reviews: [
      { user: "Rohan", rating: 5, comment: "Perfect crust and flavor!", date: "2025-01-03" },
      { user: "Nitu", rating: 4, comment: "Loved it, but cheese could be more.", date: "2025-01-06" }
    ]
  },

  { 
    id: 3, 
    name: "Spring Rolls", 
    price: 200, 
    category: "Snacks & Sides", 
    image: burger,
    description: "Golden and crispy spring rolls filled with seasoned vegetables and served with a delicious dipping sauce.",
    rating: 4.3,
    reviews: [
      { user: "Kamal", rating: 4, comment: "Crispy and tasty!", date: "2025-01-07" },
      { user: "Maya", rating: 5, comment: "Loved the crunch!", date: "2025-01-09" }
    ]
  },

  { 
    id: 4, 
    name: "Grilled Chicken", 
    price: 480, 
    category: "Light Meals", 
    image: cake,
    description: "Tender chicken breast marinated with spices and grilled for a smoky, juicy flavor. A healthy and satisfying choice.",
    rating: 4.4,
    reviews: [
      { user: "Arjun", rating: 5, comment: "Very tender and flavorful!", date: "2025-01-02" },
      { user: "Pooja", rating: 4, comment: "Good taste but slightly dry in some bites.", date: "2025-01-06" }
    ]
  },

  { 
    id: 5, 
    name: "Chocolate Cake", 
    price: 300, 
    category: "Bakery & Desserts", 
    image: cake,
    description: "Soft, moist chocolate sponge layered with creamy chocolate frosting—perfect for chocolate lovers.",
    rating: 4.9,
    reviews: [
      { user: "Sumi", rating: 5, comment: "So soft and tasty!", date: "2025-01-04" },
      { user: "Bikash", rating: 5, comment: "Absolutely delicious!", date: "2025-01-07" }
    ]
  },

  { 
    id: 6, 
    name: "Vanilla Ice Cream", 
    price: 180, 
    category: "Bakery & Desserts", 
    image: icecream,
    description: "Smooth, creamy vanilla ice cream made with natural vanilla and fresh milk.",
    rating: 4.2,
    reviews: [
      { user: "Hari", rating: 4, comment: "Creamy but slightly sweet.", date: "2025-01-08" },
      { user: "Rita", rating: 5, comment: "Perfect taste and texture.", date: "2025-01-09" }
    ]
  },

  { 
    id: 7, 
    name: "Lemon Iced Tea", 
    price: 150, 
    category: "Drinks", 
    image: burger,
    description: "Chilled lemon iced tea brewed fresh and sweetened lightly. Refreshing and perfect with any meal.",
    rating: 4.1,
    reviews: [
      { user: "Sandesh", rating: 4, comment: "Refreshing and tasty!", date: "2025-01-03" },
      { user: "Megha", rating: 4, comment: "Good but could be colder.", date: "2025-01-06" }
    ]
  },

  { 
    id: 8, 
    name: "Family Combo", 
    price: 800, 
    category: "Special Combos", 
    image: pizza,
    description: "A large sharing meal including burgers, pizza, fries, and drinks—great value for families.",
    rating: 4.7,
    reviews: [
      { user: "Anil", rating: 5, comment: "Perfect for family gatherings!", date: "2025-01-01" },
      { user: "Reema", rating: 4, comment: "Great value for money.", date: "2025-01-05" }
    ]
  },
];

export default MenuData;

