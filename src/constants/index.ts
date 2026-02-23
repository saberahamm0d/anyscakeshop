export const DEFAULT_SETTINGS = {
  storeName: "Anys Cake Shop",
  tagline: "Bespoke Cakes & Desserts",
  logo: "/images/logo.png",
  favicon: "/favicon.ico",
  address: {
    street: "Floor 4, HS 14B, RD 68",
    area: "Gulshan 2",
    city: "Dhaka",
    country: "Bangladesh",
  },
  phones: ["+880 1745-100879", "+880 1316-361063", "+880 1319-891002", "+880 1332-139011"],
  email: "contact@anyscakeshop.com",
  socialLinks: {
    facebook: "https://facebook.com/anyscakeshop",
    instagram: "https://instagram.com/anyscakeshop",
    whatsapp: "https://wa.me/8801745100879",
    tiktok: "https://tiktok.com/@anyscakeshop",
    googleReview: "https://g.page/r/example",
  },
  workingHours: {
    sunday: { open: "09:00", close: "21:00", isClosed: false },
    monday: { open: "09:00", close: "21:00", isClosed: false },
    tuesday: { open: "09:00", close: "21:00", isClosed: false },
    wednesday: { open: "09:00", close: "21:00", isClosed: false },
    thursday: { open: "09:00", close: "21:00", isClosed: false },
    friday: { open: "09:00", close: "21:00", isClosed: false },
    saturday: { open: "09:00", close: "21:00", isClosed: false },
  },
  vatPercentage: 15,
  currency: "BDT",
  deliveryAreas: [
    { name: "Gulshan 1", charge: 0, minOrder: 0 },
    { name: "Gulshan 2", charge: 0, minOrder: 0 },
    { name: "Banani", charge: 100, minOrder: 2000 },
    { name: "Dhanmondi", charge: 150, minOrder: 2500 },
    { name: "Uttara", charge: 200, minOrder: 3000 },
    { name: "Baridhara", charge: 150, minOrder: 2500 },
  ],
  paymentConfig: {
    bKash: {
      number: "01745100879",
      instructions: "Pay to this bKash number and enter transaction ID",
    },
    Nagad: {
      number: "01745100879",
      instructions: "Pay to this Nagad number and enter transaction ID",
    },
    card: {
      enabled: false,
      stripeKey: "",
    },
  },
  orderPrefix: "ACS",
  minAdvanceHours: 6,
  sameDayDeliveryCutoff: "12:00",
};

export const ORDER_STATUSES = [
  { value: "pending", label: "Pending", color: "yellow" },
  { value: "confirmed", label: "Confirmed", color: "blue" },
  { value: "preparing", label: "Preparing", color: "orange" },
  { value: "ready", label: "Ready", color: "purple" },
  { value: "out_for_delivery", label: "Out for Delivery", color: "pink" },
  { value: "delivered", label: "Delivered", color: "green" },
  { value: "cancelled", label: "Cancelled", color: "red" },
  { value: "refunded", label: "Refunded", color: "gray" },
];

export const CAKE_SHAPES = [
  "Round",
  "Square",
  "Heart",
  "Sheet",
  "Tiered",
  "Custom",
];

export const ADD_ONS = [
  { name: "Cake candles", price: 50 },
  { name: "Cake topper", price: 150 },
  { name: "Card", price: 30 },
  { name: "Ribbons", price: 80 },
  { name: "Additional note", price: 20 },
  { name: "Flower bouquet (Small)", price: 500 },
  { name: "Flower bouquet (Medium)", price: 800 },
  { name: "Flower bouquet (Large)", price: 1200 },
  { name: "Balloons", price: 200 },
];

export const BOUQUET_SIZES = ["Small", "Medium", "Large"];

export const TIME_SLOTS = [
  "09:00 AM - 11:00 AM",
  "11:00 AM - 01:00 PM",
  "01:00 PM - 03:00 PM",
  "03:00 PM - 05:00 PM",
  "05:00 PM - 07:00 PM",
  "07:00 PM - 09:00 PM",
];
