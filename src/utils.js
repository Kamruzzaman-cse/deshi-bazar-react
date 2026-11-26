export const formatPrice = (amount) => `৳${amount.toLocaleString("en-BD")}`;

export const DELIVERY_CHARGE = { inside: 60, outside: 120 };
export const FREE_DELIVERY_THRESHOLD = 5000;

export const getDeliveryCharge = (amount, area) =>
  amount >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE[area];
