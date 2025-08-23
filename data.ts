// data.ts
// Seed input for Restaurants & MenuItems (matches your Appwrite attributes)

export type RestaurantSeed = {
  slug: string;
  name: string;
  description: string;
  imageUrl: string;      // direct URL
  openingsstart: string; // "HH:mm" — note: your attribute name has the extra "s"
  openingend: string;    // "HH:mm"
  opendays: number[];    // 0..6 (Sun..Sat)
  timezone?: string;     // optional, keep if you want it
};

export type MenuItemSeed = {
  restaurantSlug: string; // links to RestaurantSeed.slug
  name: string;
  price: number;          // Double in Appwrite -> use integers if you want whole rupees (e.g., 299)
  photoId: string;        // direct URL
  description?: string;
};

export const RESTAURANTS: RestaurantSeed[] = [
  {
    slug: "ember-dough-pizzeria",
    name: "Ember & Dough Pizzeria",
    description:
      "Neapolitan-style pies with long-fermented dough, wood-fired blistered crusts, and seasonal toppings.",
    // ✅ stable original from Wikimedia
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/4/4b/Pizza_Margherita_STL.jpg",
    openingsstart: "11:00",
    openingend: "23:00",
    opendays: [0, 1, 2, 3, 4, 5, 6],
    timezone: "Asia/Kolkata",
  },
  {
    slug: "sora-sushi-bar",
    name: "Sora Sushi Bar",
    description:
      "Classic nigiri and creative rolls, fish flown in daily and rice seasoned the Tokyo way.",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/5/5f/Sushi_platter.jpg",
    openingsstart: "12:00",
    openingend: "22:00",
    opendays: [1, 2, 3, 4, 5, 6], // closed Sun
    timezone: "Asia/Kolkata",
  },
  {
    slug: "stack-smash-burgers",
    name: "Stack & Smash Burgers",
    description:
      "Smash burgers with crisp edges, melty cheese, house pickles and soft potato buns.",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/3/3a/Cheeseburger.jpg",
    openingsstart: "11:30",
    openingend: "23:30",
    opendays: [0, 1, 2, 3, 4, 5, 6],
    timezone: "Asia/Kolkata",
  },
  {
    slug: "masala-junction",
    name: "Masala Junction",
    description:
      "North & South Indian comfort: rich curries, biryanis, and dosas with house-ground masalas.",
    // ✅ reliable butter chicken (makhani) original
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/3/3b/Chicken_makhani.jpg",
    openingsstart: "10:30",
    openingend: "22:30",
    opendays: [0, 1, 2, 3, 4, 5, 6],
    timezone: "Asia/Kolkata",
  },
  {
    slug: "bangkok-street-kitchen",
    name: "Bangkok Street Kitchen",
    description:
      "Wok-kissed Thai staples: balanced sweet, sour, salty, spicy — cooked to order.",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/7/75/Pad_Thai_in_Khon_Kaen_2.jpg",
    openingsstart: "11:00",
    openingend: "22:00",
    opendays: [1, 2, 3, 4, 5, 6],
    timezone: "Asia/Kolkata",
  },
  {
    slug: "casa-verde-taqueria",
    name: "Casa Verde Taqueria",
    description:
      "Mexico City–style tacos on fresh corn tortillas, charcoal-grilled fillings and bright salsas.",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/1/18/Tacos_al_Pastor_%28Ottawa%29.jpg",
    openingsstart: "12:00",
    openingend: "23:00",
    opendays: [0, 1, 2, 3, 4, 5, 6],
    timezone: "America/Mexico_City",
  },
  {
    slug: "morning-bean-cafe",
    name: "Morning Bean Café",
    description:
      "Specialty coffee, flaky pastries and all-day brunch plates in a cozy nook.",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/4/45/A_small_cup_of_coffee.JPG",
    openingsstart: "08:00",
    openingend: "20:00",
    opendays: [0, 1, 2, 3, 4, 5, 6],
    timezone: "Asia/Kolkata",
  },
];

// 5 items per restaurant. The ones you said were failing now use stable originals.

export const MENU_ITEMS: MenuItemSeed[] = [
  // --- Ember & Dough Pizzeria ---
  {
    restaurantSlug: "ember-dough-pizzeria",
    name: "Margherita",
    price: 399,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/4/4b/Pizza_Margherita_STL.jpg",
    description: "San Marzano tomatoes, fior di latte, basil, olive oil.",
  },
  {
    restaurantSlug: "ember-dough-pizzeria",
    name: "Pepperoni",
    price: 449,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/a/aa/Pepperoni_pizza.jpg",
    description: "Crispy pepperoni cups, mozzarella, oregano.",
  },
  {
    restaurantSlug: "ember-dough-pizzeria",
    name: "Funghi",
    price: 429,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/2/2d/Pizza_Porcini_2.jpg",
    description: "Roasted mushrooms, garlic, thyme, pecorino.",
  },
  {
    restaurantSlug: "ember-dough-pizzeria",
    name: "Four Cheese",
    price: 459,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/1/1c/Quattro_formaggi_-_pizza.jpg",
    description: "Mozzarella, gorgonzola, provolone, parmesan.",
  },
  {
    restaurantSlug: "ember-dough-pizzeria",
    name: "Veggie Supreme",
    price: 439,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/7/7f/Pizza_vegetariana_in_Roma.jpg",
    description: "Peppers, olives, onion, tomato, herbs.",
  },

  // --- Sora Sushi Bar ---
  {
    restaurantSlug: "sora-sushi-bar",
    name: "Assorted Nigiri",
    price: 699,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/9/9f/Nigiri_sushi_set.jpg",
    description: "Chef’s selection of seasonal fish.",
  },
  {
    restaurantSlug: "sora-sushi-bar",
    name: "Sushi Platter",
    price: 749,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/5/5f/Sushi_platter.jpg",
    description: "Mixed rolls and nigiri for sharing.",
  },
  {
    restaurantSlug: "sora-sushi-bar",
    name: "Sashimi Deluxe",
    price: 799,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/3/3a/Sashimi_moriawase.jpg",
    description: "Thick-cut sashimi, wasabi, shoyu.",
  },
  {
    restaurantSlug: "sora-sushi-bar",
    name: "Ramen Shoyu",
    price: 499,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/1/1e/Shoyu_ramen_by_shining_darkness.jpg",
    description: "Clear soy broth, chashu, menma, scallion.",
  },
  {
    restaurantSlug: "sora-sushi-bar",
    name: "Okonomiyaki",
    price: 379,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/6/6a/Okonomiyaki_001.jpg",
    description: "Savory cabbage pancake, bonito, sauce, mayo.",
  },

  // --- Stack & Smash Burgers ---
  {
    restaurantSlug: "stack-smash-burgers",
    name: "Cheeseburger",
    price: 299,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/3/3a/Cheeseburger.jpg",
    description: "Single smashed patty, American cheese, house sauce.",
  },
  {
    restaurantSlug: "stack-smash-burgers",
    name: "Double Smash",
    price: 389,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/4/4f/Double_cheeseburger.jpg",
    description: "Two patties, double cheese, onions, pickles.",
  },
  {
    restaurantSlug: "stack-smash-burgers",
    name: "BBQ Bacon Burger",
    price: 379,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/6/62/Bacon_cheeseburger.jpg",
    description: "Crispy bacon, cheddar, smoky BBQ sauce.",
  },
  {
    restaurantSlug: "stack-smash-burgers",
    name: "Mushroom Swiss",
    price: 359,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/4/40/Mushroom_Swiss_burger.jpg",
    description: "Sautéed mushrooms, Swiss, garlic mayo.",
  },
  {
    restaurantSlug: "stack-smash-burgers",
    name: "Spicy Jalapeño",
    price: 349,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/f/f2/Jalapeno_burger.jpg",
    description: "Pickled jalapeños, pepper jack, chipotle aioli.",
  },

  // --- Masala Junction ---
  {
    restaurantSlug: "masala-junction",
    name: "Butter Chicken",
    price: 379,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/3/3b/Chicken_makhani.jpg",
    description: "Tandoori chicken in creamy tomato makhani.",
  },
  {
    restaurantSlug: "masala-junction",
    name: "Chicken Biryani",
    price: 349,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/6/6e/Hyderabadi_Chicken_Biryani.jpg",
    description: "Fragrant basmati, saffron, fried onions.",
  },
  {
    restaurantSlug: "masala-junction",
    name: "Palak Paneer",
    price: 299,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/1/12/Palak_paneer.jpg",
    description: "Spinach gravy, cottage cheese, garam masala.",
  },
  {
    restaurantSlug: "masala-junction",
    name: "Masala Dosa",
    price: 219,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/2/2f/Masala_Dosa.jpg",
    description: "Crisp rice-lentil crepe, potato masala, sambar.",
  },
  {
    restaurantSlug: "masala-junction",
    name: "Paneer Tikka",
    price: 329,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/4/41/Paneer_Tikka.jpg",
    description: "Charred paneer, peppers, onions, chutney.",
  },

  // --- Bangkok Street Kitchen ---
  {
    restaurantSlug: "bangkok-street-kitchen",
    name: "Pad Thai",
    price: 299,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/7/75/Pad_Thai_in_Khon_Kaen_2.jpg",
    description: "Tamarind, palm sugar, peanuts, bean sprouts.",
  },
  {
    restaurantSlug: "bangkok-street-kitchen",
    name: "Green Curry Chicken",
    price: 329,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/d/d3/Kaeng_khiao_waan_kai.jpg",
    description: "Coconut, Thai basil, eggplant, kaffir lime.",
  },
  {
    restaurantSlug: "bangkok-street-kitchen",
    name: "Tom Yum Soup",
    price: 219,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/6/6b/Tom_yum_kung.jpg",
    description: "Hot-sour broth, prawns, lemongrass, galangal.",
  },
  {
    restaurantSlug: "bangkok-street-kitchen",
    name: "Pad See Ew",
    price: 289,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/1/17/Pad_See_Ew_%2B_Pineapple_Fried_Rice.jpg",
    description: "Wok-fried wide rice noodles, gai lan, egg.",
  },
  {
    restaurantSlug: "bangkok-street-kitchen",
    name: "Som Tam (Papaya Salad)",
    price: 199,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/1/1a/Som_tam.jpg",
    description: "Green papaya, lime, chilies, peanuts.",
  },

  // --- Casa Verde Taqueria ---
  {
    restaurantSlug: "casa-verde-taqueria",
    name: "Tacos al Pastor",
    price: 249,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/1/18/Tacos_al_Pastor_%28Ottawa%29.jpg",
    description: "Marinated pork, pineapple, onion, cilantro.",
  },
  {
    restaurantSlug: "casa-verde-taqueria",
    name: "Carne Asada Taco",
    price: 269,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/4/4d/Carne_asada_tacos.jpg",
    description: "Grilled steak, salsa roja, lime.",
  },
  {
    restaurantSlug: "casa-verde-taqueria",
    name: "Chicken Tinga Taco",
    price: 229,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/8/85/Tinga_de_pollo.jpg",
    description: "Chipotle-tomato pulled chicken, crema.",
  },
  {
    restaurantSlug: "casa-verde-taqueria",
    name: "Veggie Quesadilla",
    price: 239,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/4/4d/Quesadilla.jpg",
    description: "Peppers, onions, Oaxaca cheese, pico.",
  },
  {
    restaurantSlug: "casa-verde-taqueria",
    name: "Churros",
    price: 149,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/d/d1/Churros_Madrid.jpg",
    description: "Crispy sticks, cinnamon sugar, chocolate dip.",
  },

  // --- Morning Bean Café ---
  {
    restaurantSlug: "morning-bean-cafe",
    name: "Cappuccino",
    price: 149,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/4/45/A_small_cup_of_coffee.JPG",
    description: "Double shot, steamed milk, silky foam.",
  },
  {
    restaurantSlug: "morning-bean-cafe",
    name: "Butter Croissant",
    price: 129,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/6/6f/Croissant-P%C3%A2tisserie_Bernet.jpg",
    description: "All-butter layers, flaky and warm.",
  },
  {
    restaurantSlug: "morning-bean-cafe",
    name: "Blueberry Muffin",
    price: 119,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/1/10/Blueberry_muffin_-_goodiesfirst.jpg",
    description: "Vanilla crumb, bursting blueberries.",
  },
  {
    restaurantSlug: "morning-bean-cafe",
    name: "Buttermilk Pancakes",
    price: 159,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/6/6a/Pancakes_with_maple_syrup_and_butter.jpg",
    description: "Stack with maple syrup and butter.",
  },
  {
    restaurantSlug: "morning-bean-cafe",
    name: "Avocado Toast",
    price: 169,
    photoId:
      "https://upload.wikimedia.org/wikipedia/commons/5/57/Avocado_toast.jpg",
    description: "Sourdough, smashed avo, lemon, chili flakes.",
  },
];
