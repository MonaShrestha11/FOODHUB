const momoImage = '/Momo.jpg'
const thakaliImage = '/thakali.jpg'
const pizzaImage = '/piza.jpg'
const newariImage = '/newari.jpg'
const burgerImage = 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80'
const curryImage = 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=80'
const chickenMomoImage = '/chicken-momo.jpg'
const vegMomoImage = '/veg-momo.jpg'
const chowmeinImage = '/chowein.jpg'
const cokeImage = '/coke.jpg'
const brownieImage = '/brownie.jpg'
const vegThakaliImage = '/veg-thakali.jpg'
const sekuwaImage = '/sekuwa.jpg'
const lassiImage = '/lassi.jpg'
const iceCreamImage = '/icecream.jpg'
const fantaImage = '/fanta.jpg'
const pepperoniPizzaImage = '/pepperoni%20pizza.jpg'
const vegPizzaImage = '/veg-pizza.jpg'
const friesImage = '/fries.jpg'
const cheesecakeImage = '/cheesecake.jpg'
const chatamariImage = '/chatamari.jpg'
const choilaImage = '/choila.jpg'
const spriteImage = '/sprite.jpg'
const buffSekuwaImage = '/buff%20sekuwa.jpg'
const chickenBurgerImage = '/Chicken%20Burger.jpg'
const biryaniImage = '/Biryani.jpg'
const butterNaanImage = '/Butter%20Naan.jpg'
const paneerTikkaImage = '/Paneer%20Tikka.jpg'
const friesBasketImage = '/Fries%20Basket.jpg'
const vegBurgerImage = '/Veg%20Burger.jpg'

const momoRestaurant = {
  id: 'kathmandu-momo-house',
  name: 'Kathmandu Momo House',
  cuisine: 'Nepali, Momo',
  cuisineTags: ['Momo', 'Nepali'],
  rating: 4.7,
  deliveryTime: '25-35 min',
  deliveryMinutes: 30,
  isOpen: true,
  image: momoImage,
  coverImage: momoImage,
  logo: momoImage,
  description:
    'Fresh steamed momo, crispy sides, and comforting Nepali flavours prepared for quick city delivery.',
  items: [
    { id: 'chicken-momo', name: 'Chicken Momo', description: 'Juicy steamed dumplings filled with seasoned chicken.', price: 220, category: 'Momo', image: chickenMomoImage },
    { id: 'buff-momo', name: 'Buff Momo', description: 'Classic buffalo momo with a bold Nepali momo dip.', price: 240, category: 'Momo', image: momoImage },
    { id: 'veg-momo', name: 'Veg Momo', description: 'Soft dumplings packed with fresh vegetables and herbs.', price: 190, category: 'Momo', image: vegMomoImage },
    { id: 'chicken-chowmein', name: 'Chicken Chowmein', description: 'Street-style noodles tossed with vegetables and tender chicken.', price: 260, category: 'Main Course', image: chowmeinImage },
    { id: 'coke', name: 'Coke', description: 'Chilled soft drink to pair with your momo feast.', price: 80, category: 'Drinks', image: cokeImage },
    { id: 'brownie', name: 'Brownie', description: 'Warm chocolate brownie with a soft, fudgy center.', price: 180, category: 'Desserts', image: brownieImage },
  ],
}

const thakaliRestaurant = {
  id: 'thakali-kitchen',
  name: 'Thakali Kitchen',
  cuisine: 'Thakali, Nepali',
  cuisineTags: ['Nepali', 'Thakali'],
  rating: 4.8,
  deliveryTime: '30-40 min',
  deliveryMinutes: 35,
  isOpen: true,
  image: thakaliImage,
  coverImage: thakaliImage,
  logo: thakaliImage,
  description:
    'Hearty Thakali sets served with rice, dal, tarkari, achar, and a warm home-style touch.',
  items: [
    { id: 'chicken-thakali-set', name: 'Chicken Thakali Set', description: 'A generous plate with rice, curry, ghee, achar, and chicken.', price: 520, category: 'Main Course', image: thakaliImage },
    { id: 'veg-thakali-set', name: 'Veg Thakali Set', description: 'Balanced vegetarian Thakali meal with seasonal curry selections.', price: 420, category: 'Main Course', image: vegThakaliImage },
    { id: 'sekuwa', name: 'Sekuwa', description: 'Smoky grilled meat with a bold chilli-lime finish.', price: 350, category: 'Popular', image: sekuwaImage },
    { id: 'lassi', name: 'Lassi', description: 'Cooling yogurt drink to complete the meal.', price: 120, category: 'Drinks', image: lassiImage },
    { id: 'ice-cream', name: 'Ice Cream', description: 'Creamy dessert available in seasonal flavours.', price: 150, category: 'Desserts', image: iceCreamImage },
    { id: 'fanta', name: 'Fanta', description: 'Sparkling orange drink served ice cold.', price: 75, category: 'Drinks', image: fantaImage },
  ],
}

const pizzaRestaurant = {
  id: 'himalayan-pizza',
  name: 'Himalayan Pizza',
  cuisine: 'Italian, Pizza',
  cuisineTags: ['Pizza', 'Italian'],
  rating: 4.5,
  deliveryTime: '25-35 min',
  deliveryMinutes: 28,
  isOpen: true,
  image: pizzaImage,
  coverImage: pizzaImage,
  logo: pizzaImage,
  description:
    'Handmade pizza with rich sauce, melty cheese, and crowd-pleasing toppings for every craving.',
  items: [
    { id: 'margherita', name: 'Margherita', description: 'Simple tomato, basil, and mozzarella on a thin crust.', price: 650, category: 'Pizza', image: pizzaImage },
    { id: 'pepperoni', name: 'Pepperoni', description: 'Rich pepperoni pizza finished with Italian herbs.', price: 780, category: 'Pizza', image: pepperoniPizzaImage },
    { id: 'veggie-pizza', name: 'Veggie Pizza', description: 'Loaded with colourful vegetables and extra cheese.', price: 700, category: 'Pizza', image: vegPizzaImage },
    { id: 'fries', name: 'Fries', description: 'Golden fries with a crispy exterior and soft centre.', price: 180, category: 'Popular', image: friesImage },
    { id: 'coke-2', name: 'Coke', description: 'Classic fizzy refreshment.', price: 80, category: 'Drinks', image: cokeImage },
    { id: 'cheesecake', name: 'Cheesecake', description: 'Soft cheesecake with a light cream finish.', price: 250, category: 'Desserts', image: cheesecakeImage },
  ],
}

const newariRestaurant = {
  id: 'newari-bhansa',
  name: 'Newari Bhansa',
  cuisine: 'Newari',
  cuisineTags: ['Newari', 'Nepali'],
  rating: 4.6,
  deliveryTime: '35-45 min',
  deliveryMinutes: 40,
  isOpen: true,
  image: newariImage,
  coverImage: newariImage,
  logo: newariImage,
  description:
    'A rich Newari spread featuring classic festive dishes, aromatics, and bold flavours.',
  items: [
    { id: 'newari-khaja-set', name: 'Newari Khaja Set', description: 'Traditional platter with beaten rice, soybeans, and achar.', price: 480, category: 'Main Course', image: newariImage },
    { id: 'chatamari', name: 'Chatamari', description: 'Savory Newari rice crepe topped with egg and herbs.', price: 260, category: 'Popular', image: chatamariImage },
    { id: 'choila', name: 'Choila', description: 'Chargrilled spiced meat finished with mustard oil and herbs.', price: 330, category: 'Popular', image: choilaImage },
    { id: 'sprite', name: 'Sprite', description: 'Lemon-lime fizz to balance the spices.', price: 70, category: 'Drinks', image: spriteImage },
    { id: 'brownie-2', name: 'Brownie', description: 'Fudgy brownie with warm chocolate notes.', price: 180, category: 'Desserts', image: brownieImage },
    { id: 'buff-sekuwa', name: 'Buff Sekuwa', description: 'Tender buffalo skewers with charred edges and spice.', price: 360, category: 'Main Course', image: buffSekuwaImage },
  ],
}

const burgerRestaurant = {
  id: 'burger-station',
  name: 'Burger Station',
  cuisine: 'Burgers, Fast Food',
  cuisineTags: ['Burgers', 'Fast Food'],
  rating: 4.4,
  deliveryTime: '20-30 min',
  deliveryMinutes: 22,
  isOpen: false,
  image: burgerImage,
  coverImage: burgerImage,
  logo: burgerImage,
  description:
    'Stacked burgers, crispy fries, and quick bites made for a fast delivery fix.',
  items: [
    { id: 'classic-burger', name: 'Classic Burger', description: 'Juicy beef patty, cheese, and house sauce in a toasted bun.', price: 420, category: 'Burgers', image: burgerImage },
    { id: 'chicken-burger', name: 'Chicken Burger', description: 'Crispy chicken fillet with lettuce and creamy mayo.', price: 390, category: 'Burgers', image: chickenBurgerImage },
    { id: 'fries-basket', name: 'Fries Basket', description: 'Large portion of crisp fries with seasoning.', price: 160, category: 'Popular', image: friesBasketImage },
    { id: 'coke-3', name: 'Coke', description: 'Chilled cola served cold.', price: 80, category: 'Drinks', image: cokeImage },
    { id: 'ice-cream-2', name: 'Ice Cream', description: 'Creamy dessert with a smooth finish.', price: 150, category: 'Desserts', image: iceCreamImage },
    { id: 'veg-burger', name: 'Veg Burger', description: 'Colourful veggie patty with crunchy lettuce.', price: 360, category: 'Burgers', image: vegBurgerImage },
  ],
}

const curryRestaurant = {
  id: 'curry-corner',
  name: 'Curry Corner',
  cuisine: 'Indian',
  cuisineTags: ['Indian'],
  rating: 4.6,
  deliveryTime: '30-40 min',
  deliveryMinutes: 34,
  isOpen: true,
  image: curryImage,
  coverImage: curryImage,
  logo: curryImage,
  description:
    'Rich curries, soft breads, and fragrant rice plates delivered across Kathmandu.',
  items: [
    { id: 'butter-chicken', name: 'Butter Chicken', description: 'Creamy tomato butter gravy with tender chicken pieces.', price: 560, category: 'Main Course', image: curryImage },
    { id: 'biryani', name: 'Biryani', description: 'Fragrant rice layered with spices and slow-cooked meat.', price: 520, category: 'Main Course', image: biryaniImage },
    { id: 'naan', name: 'Butter Naan', description: 'Soft tandoori bread brushed with butter.', price: 90, category: 'Popular', image: butterNaanImage },
    { id: 'masala-coke', name: 'Coke', description: 'Classic chilled soft drink.', price: 80, category: 'Drinks', image: cokeImage },
    { id: 'gulab-jamun', name: 'Brownie', description: 'Rich dessert served warm for a sweet ending.', price: 180, category: 'Desserts', image: brownieImage },
    { id: 'paneer-tikka', name: 'Paneer Tikka', description: 'Smoky paneer cubes with peppers and spices.', price: 390, category: 'Popular', image: paneerTikkaImage },
  ],
}

export const restaurants = [momoRestaurant, thakaliRestaurant, pizzaRestaurant, newariRestaurant, burgerRestaurant, curryRestaurant]

export const homeCategories = [
  { name: 'Momo', emoji: '🥟', tone: 'from-red-100 to-orange-100' },
  { name: 'Pizza', emoji: '🍕', tone: 'from-orange-100 to-amber-100' },
  { name: 'Burgers', emoji: '🍔', tone: 'from-rose-100 to-red-100' },
  { name: 'Thakali', emoji: '🍛', tone: 'from-amber-100 to-orange-100' },
  { name: 'Newari', emoji: '🫓', tone: 'from-stone-100 to-orange-100' },
  { name: 'Chowmein', emoji: '🍜', tone: 'from-orange-100 to-yellow-100' },
  { name: 'Indian', emoji: '🌶️', tone: 'from-red-100 to-amber-100' },
  { name: 'Chinese', emoji: '🥢', tone: 'from-slate-100 to-red-50' },
  { name: 'Desserts', emoji: '🍰', tone: 'from-pink-100 to-rose-100' },
  { name: 'Drinks', emoji: '🥤', tone: 'from-cyan-100 to-blue-100' },
]
