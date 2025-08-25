// data.js
// --- NEW Collections seed data ---

// 1) Platform Config (global)
export const platformConfig = { 
  platformFee: 5,               // ₹5 platform fee on each order
  deliveryFee: 29,              // default delivery charge
  freeDeliveryThreshold: 399,   // free delivery if subtotal >= 399
};

// 2) Coupons (per restaurant)
// For 7 restaurants (pretend $id matches restaurants you created earlier)
export const coupons = [
  {
    restaurantId: "68aae9a900217fd4ddcc",
    code: "GOODMORNING",
    type: "fixed",
    value: 100, // ₹100 off
    minSubtotal: 300,
    activeUntil: "2025-12-31T23:59:59.000Z", // required, set far future if “no expiry”
    isActive: true,
    title: "₹100 off + Free Chai",
  },
  {
    restaurantId: "68aae9a3002eb399d4d0",
    code: "SWEET20",
    type: "percentage",
    value: 20,
    minSubtotal: 250,
    activeUntil: "2025-12-31T23:59:59.000Z",
    isActive: true,
    title: "20% off on Bengali sweets",
  },
  {
    restaurantId: "68aae99d001fb9e0ca83",
    code: "THANDAK",
    type: "fixed",
    value: 100,
    minSubtotal: 500,
    activeUntil: "2025-12-31T23:59:59.000Z",
    isActive: true,
    title: "₹100 off on Smoothies",
  },
  {
    restaurantId: "68aae9970001a8d7a12c",
    code: "VEGFREEDEL",
    type: "freeship",
    value: 0, // required even if not used for freeship
    minSubtotal: 150,
    activeUntil: "2025-12-31T23:59:59.000Z",
    isActive: true,
    title: "Free Delivery on Veg Thali orders",
  },
  {
    restaurantId: "68aae99200032a06ee2f",
    code: "CHAAT15",
    type: "percentage",
    value: 15,
    minSubtotal: 400,
    activeUntil: "2025-10-01T23:59:59.000Z", // earlier expiry
    isActive: true,
    title: "15% off on Chaats",
  },
];
