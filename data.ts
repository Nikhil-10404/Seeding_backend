// data.ts
// Seed input for Restaurants & MenuItems (matches your Appwrite attributes)

export const CATEGORIES = [
  "Chaat",
  "Fried Snacks",
  "Mumbai Specials",
  "North Indian Plates",
  "Indo-Chinese",
  "Momos",

  "Dals",
  "Curries",
  "Rice & Biryani",
  "Breads & Rotis",
  "Sides",
  "Desserts",
  "Hot Beverages",
  "Lassi & Yogurt Drinks",
  "Coolers",

  "Chai",
  "Shakes",
  "Fresh Juices",
  "Traditional Coolers",
  "Smoothies",

  "Bengali Sweets",
  "Milk Sweets",
  "Syrupy Delights",
  "Dry Sweets & Laddoos",
  "Halwas",
  "Fusion & Specials",

  "South Indian Breakfast",
  "North & West Indian Breakfast",
  "Light Snacks",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type RestaurantSeed = {
  slug: string;
  name: string;
  description: string;
  imageUrl: string;      // direct URL
  openingsstart: string; // "HH:mm"
  openingend: string;    // "HH:mm"
  opendays: number[];    // 0..6 (Sun..Sat)
  timezone?: string;
};

export type MenuItemSeed = {
  id: string;               // <— NEW: deterministic Appwrite doc ID
  restaurantSlug: string;   // links to RestaurantSeed.slug
  name: string;
  price: number;
  photoId: string;          // direct URL
  description?: string;
  category: Category;
  veg: boolean;             // <— NEW
  pairWith?: string[];      // <— NEW: IDs of other menu_items
};

export const RESTAURANTS: RestaurantSeed[] = [
  {
    slug: "street-plaza",
    name: "Chaupati",
    description:
      "Casual Indian street-food hub serving chaat, fried snacks, and Indo-Chinese favorites fresh off the wok.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQekrM3Hv2DN--qPRW3IAT0pe_Kqfz44fd70Q&s",
    openingsstart: "10:00",
    openingend: "23:00",
    opendays: [0, 1, 2, 3, 4, 5, 6],
    timezone: "Asia/Kolkata",
  },
  {
    slug: "indian-meal",
    name: "Indian Meal",
    description:
      "Wholesome vegetarian thali and ala carte: dal, sabzi, paneer, biryani, breads, sides, desserts & more.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnUIj-qxsjpKW3u-5yfobFCbe38o12p2mM6Q&s",
    openingsstart: "11:00",
    openingend: "22:30",
    opendays: [0, 1, 2, 3, 4, 5, 6],
    timezone: "Asia/Kolkata",
  },
  {
    slug: "beverage-palace",
    name: "Beverage Palace",
    description:
      "Refreshing beverages from chai and coffee to lassis, juices, shakes, and traditional Indian coolers — all non-alcoholic.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbYoZE4SxWJ8ZUm3DP6FeCXODSOMSmc3edpw&s",
    openingsstart: "09:00",
    openingend: "23:00",
    opendays: [0, 1, 2, 3, 4, 5, 6],
    timezone: "Asia/Kolkata",
  },
  {
    slug: "indian-sweets",
    name: "Indian Sweets",
    description:
      "Traditional mithai shop offering milk sweets, syrupy delights, Bengali classics, halwas, and festive treats.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLqBkoDYngTJuZ3_AkGV_Sd2IAefhXLWyHXw&s",
    openingsstart: "09:00",
    openingend: "22:00",
    opendays: [0, 1, 2, 3, 4, 5, 6],
    timezone: "Asia/Kolkata",
  },
  {
    slug: "morning-bean-cafe",
    name: "Morning Bean Café",
    description:
      "Cozy breakfast café serving Indian morning classics — from idli and poha to chai and filter coffee.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzHNV1sNWro3fKC8Ny_CUYaCtAktPWYSLR8Bv---QG2nPf4nLbIDnpZvRfwYifatRJQno&usqp=CAU",
    openingsstart: "07:00",
    openingend: "12:00",
    opendays: [0, 1, 2, 3, 4, 5, 6],
    timezone: "Asia/Kolkata",
  },
];

// ===== MENU ITEMS WITH CATEGORIES =====
// ID convention: "<restaurantSlug>__<slugified-name>"
export const MENU_ITEMS: MenuItemSeed[] = [
  // ===== CHAAT =====
  {
    id: "street-plaza__pani-puri-6-pcs",
    restaurantSlug: "street-plaza",
    name: "Pani Puri (6 pcs)",
    price: 60,
    photoId:
      "https://cdn1.foodviva.com/static-content/food-images/snacks-recipes/pani-puri/pani-puri.jpg",
    description: "Hollow puris filled with spiced potato and tangy mint–tamarind water.",
    category: "Chaat",
    veg: true,
    pairWith: ["street-plaza__jaljeera", "beverage-palace__masala-chai"], // cooler + chai snack vibe
  },
  {
    id: "street-plaza__sev-puri",
    restaurantSlug: "street-plaza",
    name: "Sev Puri",
    price: 80,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOWkNflOpGTgturS6qSS44_5VrvwfxVhcxBg&s",
    description: "Crisp puris topped with potatoes, chutneys, onions, and a shower of sev.",
    category: "Chaat",
    veg: true,
    pairWith: ["street-plaza__bhel-puri", "beverage-palace__masala-chai"],
  },
  {
    id: "street-plaza__bhel-puri",
    restaurantSlug: "street-plaza",
    name: "Bhel Puri",
    price: 90,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZvMeuOIbE1yU3idYmqM5N8XpL-qFNWj6UGA&s",
    description: "Puffed rice tossed with chutneys, onions, tomatoes, sev, and peanuts.",
    category: "Chaat",
    veg: true,
    pairWith: ["street-plaza__sev-puri"],
  },
  {
    id: "street-plaza__dahi-papdi-chaat",
    restaurantSlug: "street-plaza",
    name: "Dahi Papdi Chaat",
    price: 100,
    photoId: "https://www.whiskaffair.com/wp-content/uploads/2021/03/Dahi-Papdi-Chaat-2-3.jpg",
    description: "Papdi crackers with potatoes, yogurt, chutneys, sev, and chaat masala.",
    category: "Chaat",
    veg: true,
    pairWith: ["beverage-palace__jaljeera", "beverage-palace__rose-lassi"],
  },
  {
    id: "street-plaza__aloo-tikki-chaat",
    restaurantSlug: "street-plaza",
    name: "Aloo Tikki Chaat",
    price: 110,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLfvsHL7n0KHzVsjaq3yJVDyzYRIwZsmcXkg&s",
    description: "Crisp potato patties with chickpeas, yogurt, and sweet–spicy chutneys.",
    category: "Chaat",
    veg: true,
    pairWith: ["beverage-palace__masala-chai", "street-plaza__jaljeera"],
  },
  {
    id: "street-plaza__raj-kachori",
    restaurantSlug: "street-plaza",
    name: "Raj Kachori",
    price: 130,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSze9rRpplCE5XmRnZNdr5xm1uUSR2OnsfiOQ&s",
    description: "Giant stuffed kachori loaded with sprouts, yogurt, chutneys, and sev.",
    category: "Chaat",
    veg: true,
    pairWith: ["beverage-palace__rose-lassi", "street-plaza__jaljeera"],
  },

  // ===== FRIED SNACKS =====
  {
    id: "street-plaza__samosa-2-pcs",
    restaurantSlug: "street-plaza",
    name: "Samosa (2 pcs)",
    price: 40,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV0L9IozV75EydSfuqF22lGOrrmObtfOktOQ&s",
    description: "Classic potato–pea stuffed pastry; crisp and golden.",
    category: "Fried Snacks",
    veg: true,
    pairWith: ["beverage-palace__masala-chai", "street-plaza__jaljeera"],
  },
  {
    id: "street-plaza__kachori-2-pcs",
    restaurantSlug: "street-plaza",
    name: "Kachori (2 pcs)",
    price: 60,
    photoId:
      "https://i0.wp.com/binjalsvegkitchen.com/wp-content/uploads/2023/11/khasta-kachori-H1.jpg?fit=600%2C904&ssl=1",
    description: "Flaky fried pastry with spiced lentil/onion masala filling.",
    category: "Fried Snacks",
    veg: true,
    pairWith: ["beverage-palace__masala-chai"],
  },
  {
    id: "street-plaza__bread-pakora",
    restaurantSlug: "street-plaza",
    name: "Bread Pakora",
    price: 70,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS00CKyx29TVOYuhl9QykVRHGloFg8UZ92n_g&s",
    description: "Stuffed bread fritter with potato masala in besan batter.",
    category: "Fried Snacks",
    veg: true,
    pairWith: ["beverage-palace__masala-chai"],
  },
  {
    id: "street-plaza__paneer-pakora",
    restaurantSlug: "street-plaza",
    name: "Paneer Pakora",
    price: 120,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEXR669risO_kVJk0xHBM5I5Ky8gxsaKM9dA&s",
    description: "Chunky paneer fritters in spiced gram-flour batter.",
    category: "Fried Snacks",
    veg: true,
    pairWith: ["beverage-palace__masala-chai", "street-plaza__jaljeera"],
  },
  {
    id: "street-plaza__mirchi-bhajiya",
    restaurantSlug: "street-plaza",
    name: "Mirchi Bhajiya",
    price: 90,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLbMnE1TqaXESmyS8kRaiKI7Vt_X5y02Crnw&s",
    description: "Large green chilies dipped in besan and fried; served with chutney.",
    category: "Fried Snacks",
    veg: true,
    pairWith: ["beverage-palace__jaljeera", "beverage-palace__shikanji"],
  },
  {
    id: "street-plaza__assorted-pakode",
    restaurantSlug: "street-plaza",
    name: "Assorted Pakode",
    price: 110,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqEQ7qxtlnES3BniiEzMxzRhzlbCUQ1K3_Dw&s",
    description: "Mix veg fritters—onion, potato, spinach—served hot and crispy.",
    category: "Fried Snacks",
    veg: true,
    pairWith: ["beverage-palace__masala-chai"],
  },

  // ===== MUMBAI SPECIALS =====
  {
    id: "street-plaza__vada-pav",
    restaurantSlug: "street-plaza",
    name: "Vada Pav",
    price: 35,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrKYIBLApctqbW0CcvzixDRmbkaCF7O0-K-Q&s",
    description: "Batata vada in pav with dry garlic chutney and fried chili.",
    category: "Mumbai Specials",
    veg: true,
    pairWith: ["beverage-palace__masala-chai"],
  },
  {
    id: "street-plaza__pav-bhaji",
    restaurantSlug: "street-plaza",
    name: "Pav Bhaji",
    price: 160,
    photoId:
      "https://www.cubesnjuliennes.com/wp-content/uploads/2020/07/Instant-Pot-Mumbai-Pav-Bhaji-Recipe.jpg",
    description: "Buttery mashed veg curry with toasted pav, onions, and lemon.",
    category: "Mumbai Specials",
    veg: true,
    pairWith: ["beverage-palace__cold-coffee-with-ice-cream", "beverage-palace__sweet-lassi"],
  },
  {
    id: "street-plaza__misal-pav",
    restaurantSlug: "street-plaza",
    name: "Misal Pav",
    price: 140,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUNZbBx89oWYecQHm1sXljQBKszYxNFWknog&s",
    description: "Sprouted moth beans curry with farsan, onions, lemon, and pav.",
    category: "Mumbai Specials",
    veg: true,
    pairWith: ["beverage-palace__shikanji", "street-plaza__jaljeera"],
  },
  {
    id: "street-plaza__tawa-pulao",
    restaurantSlug: "street-plaza",
    name: "Tawa Pulao",
    price: 130,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4eryCHEEMW0t_eaNSXN2jzv03v8NgNxJTyA&s",
    description: "Street-style pulao tossed on tawa with pav bhaji masala and veggies.",
    category: "Mumbai Specials",
    veg: true,
    pairWith: ["street-plaza__paneer-chilli-gravy", "street-plaza__gobi-manchurian-dry"],
  },

  // ===== NORTH INDIAN PLATES =====
  {
    id: "street-plaza__chhole-bhature",
    restaurantSlug: "street-plaza",
    name: "Chhole Bhature",
    price: 180,
    photoId: "https://assets.cntraveller.in/photos/623959d9af0baef6cf18daef/1:1/w_3400,h_3400,c_limit/636144902",
    description: "Spicy chickpea curry with two fluffy bhature, onion, and pickle.",
    category: "North Indian Plates",
    veg: true,
    pairWith: ["indian-meal__green-salad", "indian-meal__masala-papad", "beverage-palace__salted-lassi"],
  },
  {
    id: "street-plaza__rajma-chawal",
    restaurantSlug: "street-plaza",
    name: "Rajma Chawal",
    price: 160,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWi7P886UYazDyjSXhbBltQbL3fM1I35piyg&s",
    description: "Comforting red kidney bean curry served with steamed rice.",
    category: "North Indian Plates",
    veg: true,
    pairWith: ["indian-meal__green-salad", "indian-meal__boondi-raita"],
  },
  {
    id: "street-plaza__kadhi-chawal",
    restaurantSlug: "street-plaza",
    name: "Kadhi Chawal",
    price: 150,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7qKGWaD-Aj1rhE23Od0rxFhgSvvnzKc1VBA&s",
    description: "Tangy yogurt–gram flour kadhi with steamed rice and papad.",
    category: "North Indian Plates",
    veg: true,
    pairWith: ["indian-meal__masala-papad", "indian-meal__green-salad"],
  },

  // ===== INDO-CHINESE =====
  {
    id: "street-plaza__veg-chowmein-hakka-noodles",
    restaurantSlug: "street-plaza",
    name: "Veg Chowmein (Hakka Noodles)",
    price: 140,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHI6vHr6V8yiVoYNezh3ViC4ZcCD7U_0kuuw&s",
    description: "Stir-fried noodles with mixed veggies, soy, and chili.",
    category: "Indo-Chinese",
    veg: true,
    pairWith: ["street-plaza__veg-fried-rice", "street-plaza__gobi-manchurian-dry"],
  },
  {
    id: "street-plaza__schezwan-noodles",
    restaurantSlug: "street-plaza",
    name: "Schezwan Noodles",
    price: 150,
    photoId:
      "https://www.cookwithmanali.com/wp-content/uploads/2021/08/Schezwan-Noodles-500x500.jpg",
    description: "Fiery noodles tossed with Schezwan sauce and spring onions.",
    category: "Indo-Chinese",
    veg: true,
    pairWith: ["street-plaza__paneer-chilli-gravy", "street-plaza__veg-fried-rice"],
  },
  {
    id: "street-plaza__veg-fried-rice",
    restaurantSlug: "street-plaza",
    name: "Veg Fried Rice",
    price: 130,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYjWhY7iONQJHtjfVRcxBlLzG-2hwvX3UfkA&s",
    description: "Wok-tossed rice with carrots, beans, peppers, and scallions.",
    category: "Indo-Chinese",
    veg: true,
    pairWith: ["street-plaza__schezwan-noodles", "street-plaza__paneer-chilli-gravy"],
  },
  {
    id: "street-plaza__gobi-manchurian-dry",
    restaurantSlug: "street-plaza",
    name: "Gobi Manchurian (Dry)",
    price: 160,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdFvDYcHMMbeq0soauXwAmGGscxesNDJfK2g&s",
    description: "Crispy cauliflower florets tossed in tangy Manchurian sauce.",
    category: "Indo-Chinese",
    veg: true,
    pairWith: ["street-plaza__veg-chowmein-hakka-noodles"],
  },
  {
    id: "street-plaza__paneer-chilli-gravy",
    restaurantSlug: "street-plaza",
    name: "Paneer Chilli (Gravy)",
    price: 190,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLL7ELazVbZPsu6A-qDZrMCtq9h6ZR8iMGMA&s",
    description: "Paneer cubes in a spicy soy-chili gravy with peppers and onions.",
    category: "Indo-Chinese",
    veg: true,
    pairWith: ["street-plaza__veg-fried-rice", "street-plaza__schezwan-noodles"],
  },

  // ===== MOMOS =====
  {
    id: "street-plaza__steamed-veg-momos-8-pcs",
    restaurantSlug: "street-plaza",
    name: "Steamed Veg Momos (8 pcs)",
    price: 120,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcF5S7jQ-5_Wxyw3_DahapP94Un1V25PmlLw&s",
    description: "Tibetan-style dumplings with veggie filling and spicy chutney.",
    category: "Momos",
    veg: true,
    pairWith: ["street-plaza__veg-chowmein-hakka-noodles"],
  },
  {
    id: "street-plaza__fried-veg-momos-8-pcs",
    restaurantSlug: "street-plaza",
    name: "Fried Veg Momos (8 pcs)",
    price: 140,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2OcQX9lOAahCaZcw4Pc6lxFvvzMoZudCiyg&s",
    description: "Crisp fried momos served with hot garlic dip.",
    category: "Momos",
    veg: true,
    pairWith: ["street-plaza__veg-chowmein-hakka-noodles"],
  },

  // ===== INDIAN MEAL: DALS =====
  {
    id: "indian-meal__dal-tadka",
    restaurantSlug: "indian-meal",
    name: "Dal Tadka",
    price: 140,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQGwVCZeNNx5-_CDWHPJvTZZ1shzw_MyFG_g&s",
    description: "Yellow lentils with tempered cumin, garlic, ghee, and red chili.",
    category: "Dals",
    veg: true,
    pairWith: ["indian-meal__jeera-rice", "indian-meal__tawa-roti-2-pcs", "indian-meal__green-salad"],
  },
  {
    id: "indian-meal__dal-makhani",
    restaurantSlug: "indian-meal",
    name: "Dal Makhani",
    price: 180,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAM_sU4h_Iz_foXrcRwo2H0NBHIgFdCv_KbA&s",
    description: "Slow-cooked black lentils and kidney beans with butter and cream.",
    category: "Dals",
    veg: true,
    pairWith: ["indian-meal__jeera-rice", "indian-meal__butter-naan", "indian-meal__boondi-raita"],
  },

  // ===== INDIAN MEAL: CURRIES =====
  {
    id: "indian-meal__paneer-butter-masala",
    restaurantSlug: "indian-meal",
    name: "Paneer Butter Masala",
    price: 240,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ1kcoiXbqzazXFd2VrQPaheS9YU7Bss8eHw&s",
    description: "Creamy tomato gravy with melt-in-mouth paneer cubes and kasuri methi.",
    category: "Curries",
    veg: true,
    pairWith: ["indian-meal__butter-naan", "indian-meal__jeera-rice", "indian-meal__boondi-raita"],
  },
  {
    id: "indian-meal__palak-paneer",
    restaurantSlug: "indian-meal",
    name: "Palak Paneer",
    price: 230,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNWssGcGejWD3GjOUlWJavoQgJvPwYrgcixA&s",
    description: "Pureed spinach curry with tender paneer and mild spices.",
    category: "Curries",
    veg: true,
    pairWith: ["indian-meal__tawa-roti-2-pcs", "indian-meal__jeera-rice"],
  },
  {
    id: "indian-meal__aloo-gobi",
    restaurantSlug: "indian-meal",
    name: "Aloo Gobi",
    price: 150,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlmS7qVvLisBtTcTn6QXhOcLLHqSYwRwFcbg&s",
    description: "Stir-fried cauliflower and potatoes with turmeric, cumin, and coriander.",
    category: "Curries",
    veg: true,
    pairWith: ["indian-meal__butter-naan", "indian-meal__jeera-rice", "indian-meal__boondi-raita"],
  },
  {
    id: "indian-meal__mixed-vegetable-curry",
    restaurantSlug: "indian-meal",
    name: "Mixed Vegetable Curry",
    price: 160,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQYoHNzlYtz0OtwFSqfJnpiFMKEsVtsw20qw&s",
    description:
      "Seasonal veggie medley in onion-tomato base, flavored with garam masala.",
    category: "Curries",
    veg: true,
    pairWith: ["indian-meal__tawa-roti-2-pcs", "indian-meal__jeera-rice"],
  },

  // ===== INDIAN MEAL: RICE & BIRYANI =====
  {
    id: "indian-meal__jeera-rice",
    restaurantSlug: "indian-meal",
    name: "Jeera Rice",
    price: 120,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnBRRqzcFG9V4wy7XKAjZRs4jZLPWWtCH0QQ&s",
    description: "Basmati rice seasoned with cumin seeds and aromatic whole spices.",
    category: "Rice & Biryani",
    veg: true,
    pairWith: ["indian-meal__dal-tadka", "indian-meal__dal-makhani", "indian-meal__paneer-butter-masala"],
  },
  {
    id: "indian-meal__vegetable-biryani",
    restaurantSlug: "indian-meal",
    name: "Vegetable Biryani",
    price: 220,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1Ja24UiG96COANQY6LXyBO8eDYqBxYweOoQ&s",
    description: "Layered biryani with seasonal veggies, saffron, and fried onions.",
    category: "Rice & Biryani",
    veg: true,
    pairWith: ["indian-meal__raita-boondi-or-plain", "indian-meal__green-salad"], // see alias note below
  },

  // ===== INDIAN MEAL: BREADS & ROTIS =====
  {
    id: "indian-meal__tawa-roti-2-pcs",
    restaurantSlug: "indian-meal",
    name: "Tawa Roti (2 pcs)",
    price: 30,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRILSPTlaiMu6nNStOYnbT2OMHmhbUzzJ4GLA&s",
    description: "Whole-wheat flatbreads cooked on griddle—soft and lightly charred.",
    category: "Breads & Rotis",
    veg: true,
    pairWith: ["indian-meal__dal-tadka", "indian-meal__palak-paneer"],
  },
  {
    id: "indian-meal__plain-naan",
    restaurantSlug: "indian-meal",
    name: "Plain Naan",
    price: 40,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_QjV6X03aMCgERXI4XSAy4DYeC94xWS6iPQ&s",
    description: "Leavened flatbread baked in tandoor—pillowy and soft.",
    category: "Breads & Rotis",
    veg: true,
    pairWith: ["indian-meal__palak-paneer"],
  },
  {
    id: "indian-meal__butter-naan",
    restaurantSlug: "indian-meal",
    name: "Butter Naan",
    price: 60,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu0yBjOvU4BwUI5r6tJhYU5CQlAYOrqHphIg&s",
    description: "Tandoor-baked naan, slathered with melted butter.",
    category: "Breads & Rotis",
    veg: true,
    pairWith: ["indian-meal__paneer-butter-masala", "indian-meal__aloo-gobi"],
  },

  // ===== INDIAN MEAL: SIDES =====
  {
    id: "indian-meal__boondi-raita",
    restaurantSlug: "indian-meal",
    name: "Boondi Raita",
    price: 80,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReaqPs5Syx2CnVGLb6xYLbiQUNRM7FghzKnA&s",
    description: "Yogurt with crunchy boondi, roasted cumin, and chat masala.",
    category: "Sides",
    veg: true,
    pairWith: ["indian-meal__vegetable-biryani", "indian-meal__paneer-butter-masala", "indian-meal__aloo-gobi"],
  },
  {
    id: "indian-meal__green-salad",
    restaurantSlug: "indian-meal",
    name: "Green Salad",
    price: 70,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlKGitPdmgk5Rha0dO83T-yIWYSHWXvx6O0Q&s",
    description: "Fresh cucumber, tomato, onion, and lemon segments.",
    category: "Sides",
    veg: true,
    pairWith: ["street-plaza__chhole-bhature", "street-plaza__rajma-chawal"],
  },
  {
    id: "indian-meal__masala-papad",
    restaurantSlug: "indian-meal",
    name: "Masala Papad",
    price: 40,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzz3PfJeUNh1PSHc9mhJ6diP8b33F69XADig&s",
    description: "Crispy lentil wafer, roasted or fried, ideal for dipping.",
    category: "Sides",
    veg: true,
    pairWith: ["street-plaza__kadhi-chawal", "street-plaza__chhole-bhature"],
  },
  {
    id: "indian-meal__mango-pickle",
    restaurantSlug: "indian-meal",
    name: "Mango Pickle",
    price: 20,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVqS8bxxb_MX_doo6EgZNCtJa2t3JBSg6Eiw&s",
    description: "Tangy-spicy mango achar to add punch to every bite.",
    category: "Sides",
    veg: true,
    pairWith: [],
  },
  {
    id: "indian-meal__mixed-pickle",
    restaurantSlug: "indian-meal",
    name: "Mixed Pickle",
    price: 25,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSSm7dBuzVrT3i0iS6ky2Eodrf0KgZTSQhNw&s",
    description: "Homestyle spicy pickle of mixed veggies/fruit.",
    category: "Sides",
    veg: true,
    pairWith: [],
  },

  // ===== INDIAN MEAL: DESSERTS =====
  {
    id: "indian-meal__gulab-jamun-2-pcs",
    restaurantSlug: "indian-meal",
    name: "Gulab Jamun (2 pcs)",
    price: 90,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRHpjmf-6lWzOzxaL_kZBfJtknukk1ZnnK_g&s",
    description: "Deep-fried khoya dumplings soaked in fragrant cardamom syrup.",
    category: "Desserts",
    veg: true,
    pairWith: ["beverage-palace__filter-coffee", "beverage-palace__elaichi-chai"],
  },
  {
    id: "indian-meal__kheer",
    restaurantSlug: "indian-meal",
    name: "Kheer",
    price: 110,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXVQ3lsQnQeb6sZy1unNrAMJBJOtgD9RLm5w&s",
    description: "Creamy rice pudding flavored with cardamom, almonds, and saffron.",
    category: "Desserts",
    veg: true,
    pairWith: ["beverage-palace__filter-coffee"],
  },
  {
    id: "indian-meal__rasgulla-2-pcs",
    restaurantSlug: "indian-meal",
    name: "Rasgulla (2 pcs)",
    price: 80,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPZw5edwhwaxvQAcTikUHSAt0UAgr7A0F6VA&s",
    description: "Soft cheese balls soaked in light sugar syrup.",
    category: "Desserts",
    veg: true,
    pairWith: ["beverage-palace__masala-chai"],
  },

  // ===== INDIAN MEAL: BEVERAGES =====
  {
    id: "indian-meal__masala-chai-250-ml",
    restaurantSlug: "indian-meal",
    name: "Masala Chai (250 ml)",
    price: 60,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNz8svxz897FnF-0oqyIHQwbB8VUS0-doVIQ&s",
    description:
      "Spiced tea brewed with milk, cardamom, ginger, and cinnamon.",
    category: "Hot Beverages",
    veg: true,
    pairWith: ["street-plaza__samosa-2-pcs", "street-plaza__bread-pakora"],
  },
  {
    id: "indian-meal__lassi",
    restaurantSlug: "indian-meal",
    name: "Lassi",
    price: 90,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtbYAMvpzq7bkNfWKxxHtqgd6HKl0V_shFVg&s",
    description:
      "Cold yogurt drink, either sweetened or savory with salt and spices.",
    category: "Lassi & Yogurt Drinks",
    veg: true,
    pairWith: ["street-plaza__chhole-bhature", "street-plaza__pav-bhaji"],
  },

  // ===== BEVERAGE PALACE: CHAI & HOT DRINKS =====
  {
    id: "beverage-palace__masala-chai",
    restaurantSlug: "beverage-palace",
    name: "Masala Chai",
    price: 40,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpwHPB6-3hLRn7yXX3jTHs_hhuU9KWnNaHew&s",
    description: "Strong milk tea brewed with ginger, cardamom, and spices.",
    category: "Chai",
    veg: true,
    pairWith: ["street-plaza__samosa-2-pcs", "street-plaza__bread-pakora"],
  },
  {
    id: "beverage-palace__adrak-chai",
    restaurantSlug: "beverage-palace",
    name: "Adrak Chai",
    price: 35,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWtFjTa0DxXuj0JAnrqUQfVJKsRPg6q41iXQ&s",
    description: "Ginger-infused Indian tea with milk and sugar.",
    category: "Chai",
    veg: true,
    pairWith: ["street-plaza__samosa-2-pcs"],
  },
  {
    id: "beverage-palace__elaichi-chai",
    restaurantSlug: "beverage-palace",
    name: "Elaichi Chai",
    price: 35,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC3dGJ761KpKJ5DJaz2OMRhGKQ9HWH3Uv1RQ&s",
    description: "Milk tea flavored with cardamom pods.",
    category: "Chai",
    veg: true,
    pairWith: ["indian-meal__gulab-jamun-2-pcs"],
  },
  {
    id: "beverage-palace__filter-coffee",
    restaurantSlug: "beverage-palace",
    name: "Filter Coffee",
    price: 50,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0GTpDvr6WtWtEtG2-TiGRLdq6iTOhoKhmNQ&s",
    description: "South Indian strong coffee brewed with chicory.",
    category: "Hot Beverages",
    veg: true,
    pairWith: ["indian-meal__kheer", "indian-meal__gulab-jamun-2-pcs"],
  },
  {
    id: "beverage-palace__hot-chocolate",
    restaurantSlug: "beverage-palace",
    name: "Hot Chocolate",
    price: 90,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR8Z12JUatqVUvEDej0CnBtllKvUtnhxAGDA&s",
    description: "Rich cocoa drink topped with frothy milk.",
    category: "Hot Beverages",
    veg: true,
    pairWith: [],
  },

  // ===== BEVERAGE PALACE: LASSI & YOGURT DRINKS =====
  {
    id: "beverage-palace__sweet-lassi",
    restaurantSlug: "beverage-palace",
    name: "Sweet Lassi",
    price: 80,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDJl5giiE26PIj2AiDVRiVzwuqVuXVJX7MHg&s",
    description: "Classic Punjabi lassi made with yogurt, sugar, and cardamom.",
    category: "Lassi & Yogurt Drinks",
    veg: true,
    pairWith: ["street-plaza__pav-bhaji"],
  },
  {
    id: "beverage-palace__salted-lassi",
    restaurantSlug: "beverage-palace",
    name: "Salted Lassi",
    price: 70,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU6aY15z_BpfmjNFPCC4m9IqFcs26LZr1ofQ&s",
    description: "Savory lassi with salt, cumin, and mint.",
    category: "Lassi & Yogurt Drinks",
    veg: true,
    pairWith: ["street-plaza__chhole-bhature"],
  },
  {
    id: "beverage-palace__mango-lassi",
    restaurantSlug: "beverage-palace",
    name: "Mango Lassi",
    price: 100,
    photoId:
      "https://lentillovingfamily.com/wp-content/uploads/2025/05/mango-lassi-2.jpg",
    description: "Seasonal mango blended with yogurt and sugar.",
    category: "Lassi & Yogurt Drinks",
    veg: true,
    pairWith: [],
  },
  {
    id: "beverage-palace__rose-lassi",
    restaurantSlug: "beverage-palace",
    name: "Rose Lassi",
    price: 90,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE6_j7rt65yroVmm0nGabgHBZd-M6co2mY3A&s",
    description: "Refreshing rose-flavored yogurt lassi.",
    category: "Lassi & Yogurt Drinks",
    veg: true,
    pairWith: ["street-plaza__dahi-papdi-chaat", "street-plaza__raj-kachori"],
  },

  // ===== BEVERAGE PALACE: SHAKES =====
  {
    id: "beverage-palace__chocolate-shake",
    restaurantSlug: "beverage-palace",
    name: "Chocolate Shake",
    price: 120,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRQVM5o2WYIKov2153CCjO0p7iFFxYWvoRhw&s",
    description: "Thick milkshake blended with chocolate syrup and ice cream.",
    category: "Shakes",
    veg: true,
    pairWith: [],
  },
  {
    id: "beverage-palace__strawberry-shake",
    restaurantSlug: "beverage-palace",
    name: "Strawberry Shake",
    price: 130,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMJz9AJaSntRb6VM4-hyeS-_M6zqLJ_iMONw&s",
    description: "Fresh strawberry shake with ice cream and milk.",
    category: "Shakes",
    veg: true,
    pairWith: [],
  },
  {
    id: "beverage-palace__oreo-shake",
    restaurantSlug: "beverage-palace",
    name: "Oreo Shake",
    price: 140,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoO-Sa3oXjmOAq2jptEqJ3RfOhMGKkYaWmNA&s",
    description: "Creamy shake blended with Oreo cookies and vanilla ice cream.",
    category: "Shakes",
    veg: true,
    pairWith: [],
  },
  {
    id: "beverage-palace__cold-coffee-with-ice-cream",
    restaurantSlug: "beverage-palace",
    name: "Cold Coffee with Ice Cream",
    price: 150,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSss3bDs6Eyk-JqzqS5RZUNqrOIbdKQl4f3ww&s",
    description: "Iced coffee blended with milk, sugar, and topped with ice cream.",
    category: "Shakes",
    veg: true,
    pairWith: ["street-plaza__pav-bhaji"],
  },

  // ===== BEVERAGE PALACE: FRESH JUICES =====
  {
    id: "beverage-palace__orange-juice",
    restaurantSlug: "beverage-palace",
    name: "Orange Juice",
    price: 100,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZpNN4dga86zdxA7vuZe7buutZMxq35Pva6Q&s",
    description: "Freshly squeezed seasonal oranges.",
    category: "Fresh Juices",
    veg: true,
    pairWith: [],
  },
  {
    id: "beverage-palace__watermelon-juice",
    restaurantSlug: "beverage-palace",
    name: "Watermelon Juice",
    price: 90,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCvjbA39Pw3ZpndWbDD9WwtX9T6D5r91OKA&s",
    description: "Chilled refreshing watermelon juice.",
    category: "Fresh Juices",
    veg: true,
    pairWith: [],
  },
  {
    id: "beverage-palace__sugarcane-juice",
    restaurantSlug: "beverage-palace",
    name: "Sugarcane Juice",
    price: 60,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJERVZYeIzsRsVBeasVFJ7_SFAu8TelGvHjA&s",
    description: "Classic roadside ganne ka juice with ginger and lemon.",
    category: "Fresh Juices",
    veg: true,
    pairWith: [],
  },
  {
    id: "beverage-palace__pineapple-juice",
    restaurantSlug: "beverage-palace",
    name: "Pineapple Juice",
    price: 110,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8HscEiKRtpZJ7HbhwPJvxW7CgT1he6bgq5Q&s",
    description: "Sweet and tangy pineapple juice served chilled.",
    category: "Fresh Juices",
    veg: true,
    pairWith: [],
  },
  {
    id: "beverage-palace__mixed-fruit-juice",
    restaurantSlug: "beverage-palace",
    name: "Mixed Fruit Juice",
    price: 130,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQrwROIbcE7XENDsM96iGPntfc67G8iMdYRQ&s",
    description: "Blend of seasonal fruits in a refreshing juice.",
    category: "Fresh Juices",
    veg: true,
    pairWith: [],
  },

  // ===== BEVERAGE PALACE: TRADITIONAL COOLERS =====
  {
    id: "beverage-palace__jaljeera",
    restaurantSlug: "beverage-palace",
    name: "Jaljeera",
    price: 40,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ19lpNNftSdcQuHRqtTOSGPMMzdnKUscfJxw&s",
    description: "Tangy cumin-spiced cooler with mint and lemon.",
    category: "Traditional Coolers",
    veg: true,
    pairWith: ["street-plaza__pani-puri-6-pcs", "street-plaza__aloo-tikki-chaat"],
  },
  {
    id: "beverage-palace__shikanji",
    restaurantSlug: "beverage-palace",
    name: "Shikanji",
    price: 50,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx5DO5CbJnJ6j_uw3gyN22FEbRHOHu4UJIdg&s",
    description: "Classic North Indian lemonade with black salt and spices.",
    category: "Traditional Coolers",
    veg: true,
    pairWith: ["street-plaza__misal-pav", "street-plaza__mirchi-bhajiya"],
  },
  {
    id: "beverage-palace__thandai",
    restaurantSlug: "beverage-palace",
    name: "Thandai",
    price: 80,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP7iAd2D0k3W9gUZ19TyVkgoiz4u8Ym7ofjQ&s",
    description: "Milk-based cooler with saffron, almonds, and spices.",
    category: "Traditional Coolers",
    veg: true,
    pairWith: [],
  },
  {
    id: "beverage-palace__kokum-sharbat",
    restaurantSlug: "beverage-palace",
    name: "Kokum Sharbat",
    price: 70,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC0OKjrgROs19D29AT5evVsi10vrPEw6BvVA&s",
    description: "Refreshing Maharashtrian cooler made with kokum fruit.",
    category: "Traditional Coolers",
    veg: true,
    pairWith: [],
  },

  // ===== BEVERAGE PALACE: SMOOTHIES =====
  {
    id: "beverage-palace__banana-smoothie",
    restaurantSlug: "beverage-palace",
    name: "Banana Smoothie",
    price: 110,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRd2Y2aP3l0vdTkSVAnJqNkXPeqmwcNrGT1Pw&s",
    description: "Thick smoothie with banana, yogurt, and honey.",
    category: "Smoothies",
    veg: true,
    pairWith: [],
  },
  {
    id: "beverage-palace__mango-smoothie",
    restaurantSlug: "beverage-palace",
    name: "Mango Smoothie",
    price: 130,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGlIPQ9p5q5aWmeS2XnA-8Q-iS8FuGwGwNIQ&s",
    description: "Creamy smoothie with ripe mangoes and yogurt.",
    category: "Smoothies",
    veg: true,
    pairWith: [],
  },
  {
    id: "beverage-palace__mixed-berry-smoothie",
    restaurantSlug: "beverage-palace",
    name: "Mixed Berry Smoothie",
    price: 150,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTua7gve7vbsSFttQijWYm8GVRDTY5r9NsKhw&s",
    description: "Refreshing smoothie made with assorted berries and yogurt.",
    category: "Smoothies",
    veg: true,
    pairWith: [],
  },

  // ===== INDIAN SWEETS: MILK & BENGALI CLASSICS =====
  {
    id: "indian-sweets__rasgulla-2-pcs",
    restaurantSlug: "indian-sweets",
    name: "Rasgulla (2 pcs)",
    price: 80,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPZw5edwhwaxvQAcTikUHSAt0UAgr7A0F6VA&s",
    description: "Soft chenna dumplings soaked in light sugar syrup.",
    category: "Bengali Sweets",
    veg: true,
    pairWith: ["beverage-palace__masala-chai"],
  },
  {
    id: "indian-sweets__rajbhog",
    restaurantSlug: "indian-sweets",
    name: "Rajbhog",
    price: 100,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4cRaRm2HQL49U6dvdLHv1iM-IR52OUsnc_w&s",
    description: "Large saffron-flavored rasgulla stuffed with dry fruits.",
    category: "Bengali Sweets",
    veg: true,
    pairWith: [],
  },
  {
    id: "indian-sweets__kalakand",
    restaurantSlug: "indian-sweets",
    name: "Kalakand",
    price: 120,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRX4lsaouSP-aUO3i85YekMSjgFqrfD5RKC1A&s",
    description: "Grainy milk cake flavored with cardamom and garnished with pista.",
    category: "Milk Sweets",
    veg: true,
    pairWith: [],
  },
  {
    id: "indian-sweets__milk-cake",
    restaurantSlug: "indian-sweets",
    name: "Milk Cake",
    price: 130,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFDzaduscbVLnvPZJoRYN4ewjEPAUwWV_l3g&s",
    description: "Caramelized milk fudge with layered texture and rich taste.",
    category: "Milk Sweets",
    veg: true,
    pairWith: [],
  },
  {
    id: "indian-sweets__pedha",
    restaurantSlug: "indian-sweets",
    name: "Pedha",
    price: 90,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2s4V_9ektoAHav174OAfUo_bFdMzs7tCfjA&s",
    description: "Traditional milk peda flavored with saffron and cardamom.",
    category: "Milk Sweets",
    veg: true,
    pairWith: [],
  },

  // ===== INDIAN SWEETS: SYRUPY DELIGHTS =====
  {
    id: "indian-sweets__gulab-jamun-2-pcs",
    restaurantSlug: "indian-sweets",
    name: "Gulab Jamun (2 pcs)",
    price: 90,
    photoId: "https://falasteenifoodie.com/wp-content/uploads/2024/11/DSC02391.jpg",
    description: "Khoya balls deep-fried and soaked in rose-cardamom syrup.",
    category: "Syrupy Delights",
    veg: true,
    pairWith: ["beverage-palace__elaichi-chai", "beverage-palace__filter-coffee"],
  },
  {
    id: "indian-sweets__imarti",
    restaurantSlug: "indian-sweets",
    name: "Imarti",
    price: 80,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR00X0FzHkggdy9Nkp4x3Hr4vIdbbConI1hbQ&s",
    description: "Flower-shaped urad dal sweet fried and soaked in syrup.",
    category: "Syrupy Delights",
    veg: true,
    pairWith: [],
  },
  {
    id: "indian-sweets__jalebi-200g",
    restaurantSlug: "indian-sweets",
    name: "Jalebi (200 g)",
    price: 100,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4t_0hbPxzn1a0fqzBbtOLZ0gdNm0je6oOnw&s",
    description: "Crispy spirals fried in ghee and dipped in saffron syrup.",
    category: "Syrupy Delights",
    veg: true,
    pairWith: ["beverage-palace__masala-chai"],
  },

  // ===== INDIAN SWEETS: BENGALI DELICACIES =====
  {
    id: "indian-sweets__sandesh",
    restaurantSlug: "indian-sweets",
    name: "Sandesh",
    price: 120,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd1Wpy_VZYG-WoOLLl87Dbwj5oKfkoxyEHlQ&s",
    description: "Bengali sweet made with chenna, flavored with saffron or rose.",
    category: "Bengali Sweets",
    veg: true,
    pairWith: [],
  },
  {
    id: "indian-sweets__cham-cham",
    restaurantSlug: "indian-sweets",
    name: "Cham Cham",
    price: 130,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_f1PkmxVM0H_pyuwn0E2VUU3usV5XWY2hhQ&s",
    description: "Oblong chenna sweet stuffed with mawa and garnished with coconut.",
    category: "Bengali Sweets",
    veg: true,
    pairWith: [],
  },
  {
    id: "indian-sweets__rasmalai-2-pcs",
    restaurantSlug: "indian-sweets",
    name: "Rasmalai (2 pcs)",
    price: 150,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRe_iE1P5sbsw7izWdPDzEIn-R8tK-3yRbLA&s",
    description: "Soft rasgullas soaked in saffron milk, garnished with pista.",
    category: "Bengali Sweets",
    veg: true,
    pairWith: [],
  },

  // ===== INDIAN SWEETS: DRY SWEETS & LADD00S =====
  {
    id: "indian-sweets__motichoor-laddu-2-pcs",
    restaurantSlug: "indian-sweets",
    name: "Motichoor Laddu (2 pcs)",
    price: 80,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDO8A_XViUH7F_JbUdo0KxSJxZuyJNUPHInw&s",
    description: "Golden boondi laddus bound with ghee and cardamom.",
    category: "Dry Sweets & Laddoos",
    veg: true,
    pairWith: [],
  },
  {
    id: "indian-sweets__besan-laddu-2-pcs",
    restaurantSlug: "indian-sweets",
    name: "Besan Laddu (2 pcs)",
    price: 70,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGK0tVTEd3xWi1A-t-WIy4rronK_sCarBd-g&s",
    description: "Sweet balls made with roasted gram flour and ghee.",
    category: "Dry Sweets & Laddoos",
    veg: true,
    pairWith: [],
  },
  {
    id: "indian-sweets__dry-fruit-barfi",
    restaurantSlug: "indian-sweets",
    name: "Dry Fruit Barfi",
    price: 150,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFcxeqqe6_Z0qqFZ1aOLBW1VhN_IkePfPgwA&s",
    description: "Rich fudge made with assorted dry fruits and khoya.",
    category: "Dry Sweets & Laddoos",
    veg: true,
    pairWith: [],
  },
  {
    id: "indian-sweets__kaju-katli",
    restaurantSlug: "indian-sweets",
    name: "Kaju Katli",
    price: 160,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRks-81NKGB0VZtEPPNmN1r2LrT_wFpbKapAQ&s",
    description: "Cashew fudge cut into diamond shapes, thin and melt-in-mouth.",
    category: "Dry Sweets & Laddoos",
    veg: true,
    pairWith: [],
  },

  // ===== INDIAN SWEETS: HALWAS =====
  {
    id: "indian-sweets__gajar-ka-halwa",
    restaurantSlug: "indian-sweets",
    name: "Gajar ka Halwa",
    price: 130,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWoOTHietzqHShNaHNVP5XM5cJVnKH8qBWag&s",
    description: "Carrot halwa slow-cooked with milk, ghee, and dry fruits.",
    category: "Halwas",
    veg: true,
    pairWith: [],
  },
  {
    id: "indian-sweets__sooji-halwa",
    restaurantSlug: "indian-sweets",
    name: "Sooji Halwa",
    price: 100,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAmZCNbWJttO3yo3a4Q0g3U9_9DDgTQvbIhw&s",
    description: "Semolina halwa made with ghee, sugar, and cardamom.",
    category: "Halwas",
    veg: true,
    pairWith: [],
  },
  {
    id: "indian-sweets__moong-dal-halwa",
    restaurantSlug: "indian-sweets",
    name: "Moong Dal Halwa",
    price: 160,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS29iwggPcl-kGgwxBRY0vyIpqrNLKjHWKMEQ&s",
    description: "Rich festive halwa made with moong dal, ghee, and nuts.",
    category: "Halwas",
    veg: true,
    pairWith: [],
  },
  {
    id: "indian-sweets__badam-halwa",
    restaurantSlug: "indian-sweets",
    name: "Badam Halwa",
    price: 200,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ3U_4R1HQGNto0zacBscwuDpJtLBShMI6cQ&s",
    description: "Luxurious almond halwa with saffron and ghee.",
    category: "Halwas",
    veg: true,
    pairWith: [],
  },

  // ===== INDIAN SWEETS: FUSION & SPECIALS =====
  {
    id: "indian-sweets__chocolate-barfi",
    restaurantSlug: "indian-sweets",
    name: "Chocolate Barfi",
    price: 140,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVmdeL3CGwNs6whrRTCvLwjmQ6BrvV0_RUDg&s",
    description: "Fusion sweet—khoya barfi flavored with cocoa and chocolate.",
    category: "Fusion & Specials",
    veg: true,
    pairWith: [],
  },
  {
    id: "indian-sweets__red-velvet-sandesh",
    restaurantSlug: "indian-sweets",
    name: "Red Velvet Sandesh",
    price: 160,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS__qYypWCaASkCSVoRpmAdBcbsW5JQFirFiQ&s",
    description: "Modern twist on sandesh with red velvet flavors.",
    category: "Fusion & Specials",
    veg: true,
    pairWith: [],
  },

  // ===== MORNING BEAN CAFÉ: SOUTH INDIAN BREAKFAST =====
  {
    id: "morning-bean-cafe__idli-sambar",
    restaurantSlug: "morning-bean-cafe",
    name: "Idli Sambar",
    price: 80,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRAUitFCNq4I66Ho4ae5m36F0Xyqq0LkyZxw&s",
    description: "Steamed rice cakes served with hot sambar and coconut chutney.",
    category: "South Indian Breakfast",
    veg: true,
    pairWith: ["morning-bean-cafe__filter-coffee", "morning-bean-cafe__masala-chai"],
  },
  {
    id: "morning-bean-cafe__masala-dosa",
    restaurantSlug: "morning-bean-cafe",
    name: "Masala Dosa",
    price: 120,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQACh1yWbIwNiWJOZ-8lkt9oGkf5cdMK4DV8Q&s",
    description:
      "Crisp dosa filled with spiced potato masala, served with chutneys and sambar.",
    category: "South Indian Breakfast",
    veg: true,
    pairWith: ["morning-bean-cafe__filter-coffee", "morning-bean-cafe__masala-chai"],
  },
  {
    id: "morning-bean-cafe__medu-vada",
    restaurantSlug: "morning-bean-cafe",
    name: "Medu Vada",
    price: 90,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7V8daE2iSP_NzqS9TzFaxOKPoC5P7DxxXIg&s",
    description: "Crispy fried lentil doughnuts served with coconut chutney and sambar.",
    category: "South Indian Breakfast",
    veg: true,
    pairWith: ["morning-bean-cafe__filter-coffee"],
  },
  {
    id: "morning-bean-cafe__upma",
    restaurantSlug: "morning-bean-cafe",
    name: "Upma",
    price: 70,
    photoId: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/upma-recipe.jpg",
    description:
      "Savory semolina porridge cooked with vegetables, curry leaves, and ghee.",
    category: "South Indian Breakfast",
    veg: true,
    pairWith: ["morning-bean-cafe__filter-coffee"],
  },

  // ===== MORNING BEAN CAFÉ: NORTH/WEST INDIAN BREAKFAST =====
  {
    id: "morning-bean-cafe__aloo-paratha-with-curd",
    restaurantSlug: "morning-bean-cafe",
    name: "Aloo Paratha with Curd",
    price: 100,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaEanlmHh_HVoywrCAijLAN9rttkBaM22JJw&s",
    description:
      "Stuffed whole-wheat paratha with spiced potatoes, served with curd and pickle.",
    category: "North & West Indian Breakfast",
    veg: true,
    pairWith: ["indian-meal__mango-pickle", "beverage-palace__masala-chai"],
  },
  {
    id: "morning-bean-cafe__chole-kulche",
    restaurantSlug: "morning-bean-cafe",
    name: "Chole Kulche",
    price: 120,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbzbJt574Bne2AeVwANl1eco1LcrdBc7gDEg&s",
    description: "Spiced chickpeas with soft kulchas, a Delhi breakfast favorite.",
    category: "North & West Indian Breakfast",
    veg: true,
    pairWith: ["indian-meal__green-salad", "beverage-palace__shikanji"],
  },
  {
    id: "morning-bean-cafe__poha",
    restaurantSlug: "morning-bean-cafe",
    name: "Poha",
    price: 70,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi0WfqSYRKgWj67l7Ce4oYqTZxM7oPPUorXQ&s",
    description:
      "Flattened rice cooked with turmeric, peanuts, curry leaves, and lemon.",
    category: "North & West Indian Breakfast",
    veg: true,
    pairWith: ["beverage-palace__adrak-chai"],
  },
  {
    id: "morning-bean-cafe__thepla",
    restaurantSlug: "morning-bean-cafe",
    name: "Thepla",
    price: 90,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8uaZevO3dLuttiQ849tN62EzBHb0j_o1__g&s",
    description:
      "Gujarati-style spiced flatbreads made with wheat, fenugreek, and yogurt.",
    category: "North & West Indian Breakfast",
    veg: true,
    pairWith: ["beverage-palace__masala-chai"],
  },

  // ===== MORNING BEAN CAFÉ: LIGHT SNACKS =====
  {
    id: "morning-bean-cafe__bread-butter-toast",
    restaurantSlug: "morning-bean-cafe",
    name: "Bread Butter Toast",
    price: 50,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBu7QQ9sOSvG7CxvUenMyCJ7CfYxe8QnQ-pw&s",
    description: "Toasted bread slices spread with butter, a simple morning bite.",
    category: "Light Snacks",
    veg: true,
    pairWith: ["beverage-palace__masala-chai"],
  },
  {
    id: "morning-bean-cafe__vegetable-sandwich",
    restaurantSlug: "morning-bean-cafe",
    name: "Vegetable Sandwich",
    price: 80,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX3tuYRr2yPn17ae4oYo5ClnrNyHkRZrIDdg&s",
    description:
      "Classic Indian sandwich with cucumber, tomato, potato, and mint chutney.",
    category: "Light Snacks",
    veg: true,
    pairWith: ["beverage-palace__masala-chai"],
  },
  {
    id: "morning-bean-cafe__omelette-veg-style-besan-chilla",
    restaurantSlug: "morning-bean-cafe",
    name: "Omelette (Veg Style Besan Chilla)",
    price: 90,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-7Mhpf9Ex6FpxzJy_AQTHw7Od-5tMRay6NA&s",
    description: "Vegetarian gram-flour pancake spiced with onion, chili, and coriander.",
    category: "Light Snacks",
    veg: true,
    pairWith: ["beverage-palace__adrak-chai"],
  },

  // ===== MORNING BEAN CAFÉ: BEVERAGES =====
  {
    id: "morning-bean-cafe__masala-chai",
    restaurantSlug: "morning-bean-cafe",
    name: "Masala Chai",
    price: 40,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNxF6tvKlJCFR4gAuhac7s45byG3BoKtjlXA&s",
    description: "Milk tea brewed with ginger, cardamom, and spices.",
    category: "Hot Beverages",
    veg: true,
    pairWith: ["morning-bean-cafe__idli-sambar", "morning-bean-cafe__masala-dosa"],
  },
  {
    id: "morning-bean-cafe__filter-coffee",
    restaurantSlug: "morning-bean-cafe",
    name: "Filter Coffee",
    price: 50,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGFLXLHCpJ3CN_Gc4fOO9uBgw0A1qx8s0srA&s",
    description: "South Indian strong coffee brewed with chicory, served frothy.",
    category: "Hot Beverages",
    veg: true,
    pairWith: ["morning-bean-cafe__idli-sambar", "morning-bean-cafe__medu-vada"],
  },
  {
    id: "morning-bean-cafe__badam-milk",
    restaurantSlug: "morning-bean-cafe",
    name: "Badam Milk",
    price: 60,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfP5nLPwNi30Vgf7mXpu0ht8-8Nui5MppQuw&s",
    description: "Hot milk flavored with almonds, saffron, and cardamom.",
    category: "Hot Beverages",
    veg: true,
    pairWith: [],
  },
  {
    id: "morning-bean-cafe__fresh-lime-soda",
    restaurantSlug: "morning-bean-cafe",
    name: "Fresh Lime Soda",
    price: 50,
    photoId:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz7ySFUelBTa0gLURJ9Bep4aSq7bi362Wc6A&s",
    description: "Refreshing soda with lemon juice, served sweet or salted.",
    category: "Coolers",
    veg: true,
    pairWith: [],
  },
];
