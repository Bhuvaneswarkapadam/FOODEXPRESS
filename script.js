/**
 * FoodExpress — Main Application Script (ES6)
 * Handles catalog rendering, search & filters, localStorage cart & coupon logic,
 * demo checkout flow, live order tracking, auth validation, and UI modals/drawers.
 */

'use strict';

// ============================================================================
// 1. CATALOG DATA (8 Categories, 8 Restaurants, 16 Food Items)
// ============================================================================

const CATEGORIES = [
  { id: 'Pizza', name: 'Pizza', image: 'assets/images/pizza-margherita.jpg' },
  { id: 'Burgers', name: 'Burgers', image: 'assets/images/burger-cheese.jpg' },
  { id: 'Biryani', name: 'Biryani', image: 'assets/images/biryani-hyderabadi.jpg' },
  { id: 'Chinese', name: 'Chinese', image: 'assets/images/chinese-manchurian.jpg' },
  { id: 'South Indian', name: 'South Indian', image: 'assets/images/south-dosa.jpg' },
  { id: 'Desserts', name: 'Desserts', image: 'assets/images/dessert-gulab.jpg' },
  { id: 'Beverages', name: 'Beverages', image: 'assets/images/bev-mango-lassi.jpg' },
  { id: 'Fast Food', name: 'Fast Food', image: 'assets/images/fast-pav-bhaji.jpg' },
];

const RESTAURANTS = [
  {
    id: 'rest-1',
    name: 'The Royal Biryani House',
    category: 'Biryani',
    cuisines: 'Hyderabadi Biryani, North Indian, Kebabs',
    rating: 4.8,
    deliveryTime: '25-30 mins',
    deliveryMins: 28,
    deliveryFee: 25,
    priceRange: '₹350 for two',
    promoTag: '30% OFF up to ₹150',
    image: 'assets/images/biryani-hyderabadi.jpg',
  },
  {
    id: 'rest-2',
    name: 'Napoli Wood-Fired Pizza',
    category: 'Pizza',
    cuisines: 'Wood-Fired Pizza, Italian, Pasta',
    rating: 4.7,
    deliveryTime: '20-25 mins',
    deliveryMins: 22,
    deliveryFee: 0,
    priceRange: '₹450 for two',
    promoTag: 'Free Delivery',
    image: 'assets/images/pizza-paneer.jpg',
  },
  {
    id: 'rest-3',
    name: 'Smash & Grill Co.',
    category: 'Burgers',
    cuisines: 'Gourmet Burgers, Fries, Shakes',
    rating: 4.5,
    deliveryTime: '20-28 mins',
    deliveryMins: 24,
    deliveryFee: 20,
    priceRange: '₹320 for two',
    promoTag: 'Buy 1 Get 1 Deals',
    image: 'assets/images/burger-fries.jpg',
  },
  {
    id: 'rest-4',
    name: 'Dragon Wok Express',
    category: 'Chinese',
    cuisines: 'Indo-Chinese, Momos, Noodles',
    rating: 4.4,
    deliveryTime: '25-35 mins',
    deliveryMins: 30,
    deliveryFee: 30,
    priceRange: '₹380 for two',
    promoTag: '20% OFF Combos',
    image: 'assets/images/chinese-manchurian.jpg',
  },
  {
    id: 'rest-5',
    name: 'Madras Tiffin Club',
    category: 'South Indian',
    cuisines: 'South Indian, Filter Coffee, Tiffin',
    rating: 4.9,
    deliveryTime: '15-22 mins',
    deliveryMins: 18,
    deliveryFee: 0,
    priceRange: '₹220 for two',
    promoTag: 'Express 18-Min Delivery',
    image: 'assets/images/south-dosa.jpg',
  },
  {
    id: 'rest-6',
    name: 'Mithai & Melt Kitchen',
    category: 'Desserts',
    cuisines: 'Indian Sweets, Desserts, Ice Cream',
    rating: 4.8,
    deliveryTime: '18-25 mins',
    deliveryMins: 21,
    deliveryFee: 15,
    priceRange: '₹260 for two',
    promoTag: 'Freshly Made Daily',
    image: 'assets/images/dessert-gulab.jpg',
  },
  {
    id: 'rest-7',
    name: 'Artisan Brew & Shake Bar',
    category: 'Beverages',
    cuisines: 'Thick Shakes, Lassi, Cold Brew',
    rating: 4.6,
    deliveryTime: '15-20 mins',
    deliveryMins: 18,
    deliveryFee: 0,
    priceRange: '₹240 for two',
    promoTag: 'Free Delivery',
    image: 'assets/images/bev-iced-coffee.jpg',
  },
  {
    id: 'rest-8',
    name: 'Bombay Street Kitchen',
    category: 'Fast Food',
    cuisines: 'Pav Bhaji, Chaat, Street Fast Food',
    rating: 4.6,
    deliveryTime: '20-25 mins',
    deliveryMins: 22,
    deliveryFee: 20,
    priceRange: '₹250 for two',
    promoTag: 'Chef Special',
    image: 'assets/images/fast-pav-bhaji.jpg',
  },
];

const MENU_ITEMS = [
  {
    id: 'item-1',
    name: 'Hyderabadi Chicken Dum Biryani',
    restaurantId: 'rest-1',
    restaurantName: 'The Royal Biryani House',
    category: 'Biryani',
    price: 329,
    diet: 'non-veg',
    rating: 4.9,
    bestseller: true,
    description: 'Slow-cooked basmati rice layered with spiced tender chicken, saffron, caramelized onions & mirchi ka salan.',
    image: 'assets/images/biryani-hyderabadi.jpg',
  },
  {
    id: 'item-2',
    name: 'Awadhi Subz Zafrani Biryani',
    restaurantId: 'rest-1',
    restaurantName: 'The Royal Biryani House',
    category: 'Biryani',
    price: 269,
    diet: 'veg',
    rating: 4.7,
    bestseller: false,
    description: 'Fragrant long-grain rice cooked on dum with seasonal vegetables, mint, rose water, and roasted cashews.',
    image: 'assets/images/biryani-veg.jpg',
  },
  {
    id: 'item-3',
    name: 'Classic Butter Chicken Bowl',
    restaurantId: 'rest-1',
    restaurantName: 'The Royal Biryani House',
    category: 'Biryani',
    price: 349,
    diet: 'non-veg',
    rating: 4.8,
    bestseller: true,
    description: 'Char-grilled chicken tikka simmered in velvety tomato-butter makhani gravy with jeera rice.',
    image: 'assets/images/indian-butter-chicken.jpg',
  },
  {
    id: 'item-4',
    name: 'Wood-Fired Margherita Pizza',
    restaurantId: 'rest-2',
    restaurantName: 'Napoli Wood-Fired Pizza',
    category: 'Pizza',
    price: 299,
    diet: 'veg',
    rating: 4.7,
    bestseller: true,
    description: 'Hand-stretched sourdough crust topped with San Marzano tomatoes, fresh mozzarella & sweet basil.',
    image: 'assets/images/pizza-margherita.jpg',
  },
  {
    id: 'item-5',
    name: 'Tandoori Paneer Tikka Pizza',
    restaurantId: 'rest-2',
    restaurantName: 'Napoli Wood-Fired Pizza',
    category: 'Pizza',
    price: 379,
    diet: 'veg',
    rating: 4.8,
    bestseller: true,
    description: 'Smoky tandoori paneer cubes, crisp bell peppers, red paprika & mint mayo drizzle on molten cheese.',
    image: 'assets/images/pizza-paneer.jpg',
  },
  {
    id: 'item-6',
    name: 'Double Cheddar Smash Burger',
    restaurantId: 'rest-3',
    restaurantName: 'Smash & Grill Co.',
    category: 'Burgers',
    price: 249,
    diet: 'non-veg',
    rating: 4.6,
    bestseller: true,
    description: 'Juicy double-seared chicken patty with melted aged cheddar, pickles, and signature smoky house sauce.',
    image: 'assets/images/burger-cheese.jpg',
  },
  {
    id: 'item-7',
    name: 'Crispy Veggie Burger & Fries Combo',
    restaurantId: 'rest-3',
    restaurantName: 'Smash & Grill Co.',
    category: 'Burgers',
    price: 269,
    diet: 'veg',
    rating: 4.5,
    bestseller: false,
    description: 'Golden herb-crusted vegetable burger served with crispy salted fries and garlic aioli dip.',
    image: 'assets/images/burger-fries.jpg',
  },
  {
    id: 'item-8',
    name: 'Veg Manchurian & Hakka Combo',
    restaurantId: 'rest-4',
    restaurantName: 'Dragon Wok Express',
    category: 'Chinese',
    price: 239,
    diet: 'veg',
    rating: 4.5,
    bestseller: true,
    description: 'Crispy vegetable dumplings tossed in tangy ginger-garlic soy glaze with wok-charred spring onions.',
    image: 'assets/images/chinese-manchurian.jpg',
  },
  {
    id: 'item-9',
    name: 'Crispy Kurkure Chicken Momos (8 pcs)',
    restaurantId: 'rest-4',
    restaurantName: 'Dragon Wok Express',
    category: 'Chinese',
    price: 199,
    diet: 'non-veg',
    rating: 4.6,
    bestseller: false,
    description: 'Crunchy pan-fried dumplings stuffed with spiced minced chicken, paired with fiery red chili chutney.',
    image: 'assets/images/chinese-momos.jpg',
  },
  {
    id: 'item-10',
    name: 'Ghee Roast Masala Dosa',
    restaurantId: 'rest-5',
    restaurantName: 'Madras Tiffin Club',
    category: 'South Indian',
    price: 149,
    diet: 'veg',
    rating: 4.9,
    bestseller: true,
    description: 'Paper-thin golden crepe roasted in pure cow ghee, filled with spiced potato masala, sambar & 3 chutneys.',
    image: 'assets/images/south-dosa.jpg',
  },
  {
    id: 'item-11',
    name: 'Steamed Idli & Medu Vada Platter',
    restaurantId: 'rest-5',
    restaurantName: 'Madras Tiffin Club',
    category: 'South Indian',
    price: 129,
    diet: 'veg',
    rating: 4.8,
    bestseller: false,
    description: 'Fluffy rice cakes and crispy urad dal vadas served piping hot with Udupi sambar and coconut chutney.',
    image: 'assets/images/south-idli.jpg',
  },
  {
    id: 'item-12',
    name: 'Warm Saffron Gulab Jamun (4 pcs)',
    restaurantId: 'rest-6',
    restaurantName: 'Mithai & Melt Kitchen',
    category: 'Desserts',
    price: 139,
    diet: 'veg',
    rating: 4.9,
    bestseller: true,
    description: 'Melt-in-mouth khoya dumplings soaked in aromatic cardamom-saffron sugar syrup, garnished with pistachios.',
    image: 'assets/images/dessert-gulab.jpg',
  },
  {
    id: 'item-13',
    name: 'Alphonso Mango Lassi',
    restaurantId: 'rest-7',
    restaurantName: 'Artisan Brew & Shake Bar',
    category: 'Beverages',
    price: 149,
    diet: 'veg',
    rating: 4.8,
    bestseller: true,
    description: 'Creamy chilled probiotic yogurt blended with Ratnagiri Alphonso mango pulp and roasted pistachios.',
    image: 'assets/images/bev-mango-lassi.jpg',
  },
  {
    id: 'item-14',
    name: 'Belgian Chocolate Thick Shake',
    restaurantId: 'rest-7',
    restaurantName: 'Artisan Brew & Shake Bar',
    category: 'Beverages',
    price: 179,
    diet: 'veg',
    rating: 4.7,
    bestseller: false,
    description: 'Rich dark Belgian cocoa ice cream spun into a velvety milkshake topped with whipped cream.',
    image: 'assets/images/bev-milkshake.jpg',
  },
  {
    id: 'item-15',
    name: 'Mumbai Butter Pav Bhaji',
    restaurantId: 'rest-8',
    restaurantName: 'Bombay Street Kitchen',
    category: 'Fast Food',
    price: 169,
    diet: 'veg',
    rating: 4.7,
    bestseller: true,
    description: 'Slow-mashed spiced vegetable bhaji loaded with Amul butter, served with 2 toasted pav, onions & lemon.',
    image: 'assets/images/fast-pav-bhaji.jpg',
  },
  {
    id: 'item-16',
    name: 'Punjabi Samosa & Chutney Box (4 pcs)',
    restaurantId: 'rest-8',
    restaurantName: 'Bombay Street Kitchen',
    category: 'Fast Food',
    price: 119,
    diet: 'veg',
    rating: 4.6,
    bestseller: false,
    description: 'Flaky golden pastry triangles stuffed with spiced potatoes & green peas, served with tamarind & mint dips.',
    image: 'assets/images/fast-samosa.jpg',
  },
  {
    id: 'item-17',
    name: 'Smoky Charcoal Paneer Tikka',
    restaurantId: 'rest-1',
    restaurantName: 'The Royal Biryani House',
    category: 'Fast Food',
    price: 259,
    diet: 'veg',
    rating: 4.7,
    bestseller: false,
    description: 'Clay-oven roasted cottage cheese marinated in spiced hung curd, served with mint chutney & onion rings.',
    image: 'assets/images/indian-paneer-tikka.jpg',
  },
  {
    id: 'item-18',
    name: 'Caramel Cold Brew Iced Coffee',
    restaurantId: 'rest-7',
    restaurantName: 'Artisan Brew & Shake Bar',
    category: 'Beverages',
    price: 159,
    diet: 'veg',
    rating: 4.6,
    bestseller: false,
    description: '18-hour Chikmagalur Arabica cold brew poured over ice with salted caramel cream.',
    image: 'assets/images/bev-iced-coffee.jpg',
  },
];

const COUPONS = {
  FIRST30: {
    code: 'FIRST30',
    label: '30% OFF up to ₹150',
    minOrder: 0,
    calculateDiscount: (subtotal) => Math.min(Math.round(subtotal * 0.3), 150),
    freeDelivery: false,
  },
  BOGOFEAST: {
    code: 'BOGOFEAST',
    label: 'Flat ₹120 OFF (Min ₹399)',
    minOrder: 399,
    calculateDiscount: (subtotal) => (subtotal >= 399 ? 120 : 0),
    freeDelivery: false,
  },
  FREEDEL: {
    code: 'FREEDEL',
    label: 'Free Delivery (Min ₹199)',
    minOrder: 199,
    calculateDiscount: () => 0,
    freeDelivery: true,
  },
};

const STORAGE_KEYS = {
  CART: 'foodexpress_cart_v1',
  COUPON: 'foodexpress_coupon_v1',
  USER: 'foodexpress_user_v1',
  ORDERS: 'foodexpress_orders_v1',
  LOCATION: 'foodexpress_location_v1',
};

const ORDER_STAGES = [
  { key: 'confirmed', title: 'Order Confirmed', desc: 'Restaurant accepted your order' },
  { key: 'preparing', title: 'Preparing Food', desc: 'Chef is freshly cooking your meal' },
  { key: 'out', title: 'Out for Delivery', desc: 'Rider picked up & is on the way' },
  { key: 'delivered', title: 'Delivered', desc: 'Enjoy your delicious meal!' },
];

// ============================================================================
// 2. APPLICATION STATE
// ============================================================================

const state = {
  cart: loadFromStorage(STORAGE_KEYS.CART, []),
  couponCode: loadFromStorage(STORAGE_KEYS.COUPON, null),
  user: loadFromStorage(STORAGE_KEYS.USER, null),
  orders: loadFromStorage(STORAGE_KEYS.ORDERS, [
    {
      id: 'FE-84921',
      customerName: 'Demo Customer',
      address: '100 Feet Road, Indiranagar, Bengaluru',
      total: 478,
      paymentMethod: 'UPI (Demo)',
      stageIndex: 1,
      createdAt: 'Today, 12:15 PM',
      itemsSummary: '1x Hyderabadi Chicken Dum Biryani, 1x Alphonso Mango Lassi',
    },
  ]),
  activeTrackOrderId: 'FE-84921',
  filters: {
    category: 'all',
    restaurantId: null,
    search: '',
    diet: 'all',
    sort: 'recommended',
    restaurantQuickFilter: 'all',
  },
};

// Keep activeTrackOrderId pointed to the newest order if user already placed one
if (state.orders.length > 0) {
  state.activeTrackOrderId = state.orders[0].id;
}

// ============================================================================
// 3. UTILITIES & STORAGE HELPERS
// ============================================================================

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    console.warn(`Failed reading ${key} from localStorage`, err);
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn(`Failed saving ${key} to localStorage`, err);
  }
}

function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = '0.2s ease';
    setTimeout(() => toast.remove(), 220);
  }, 3000);
}

// Inline SVG fallback in case an image ever fails to load
const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="#fff3ee"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" font-weight="700" fill="#e23744">FoodExpress Dish</text></svg>'
  );

function attachImageFallback(imgEl) {
  imgEl.addEventListener('error', () => {
    if (imgEl.dataset.fallbackApplied) return;
    imgEl.dataset.fallbackApplied = 'true';
    imgEl.src = FALLBACK_IMAGE;
  });
}

// ============================================================================
// 4. CART CALCULATIONS & ACTIONS
// ============================================================================

function getCartDetails() {
  const enrichedItems = state.cart
    .map((entry) => {
      const product = MENU_ITEMS.find((item) => item.id === entry.id);
      if (!product) return null;
      return { ...product, qty: entry.qty, lineTotal: product.price * entry.qty };
    })
    .filter(Boolean);

  const totalCount = enrichedItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = enrichedItems.reduce((sum, item) => sum + item.lineTotal, 0);

  let discount = 0;
  let deliveryFee = subtotal === 0 ? 0 : subtotal >= 499 ? 0 : 30;
  let activeCoupon = null;

  if (state.couponCode && COUPONS[state.couponCode]) {
    const coupon = COUPONS[state.couponCode];
    if (subtotal >= coupon.minOrder) {
      activeCoupon = coupon;
      discount = coupon.calculateDiscount(subtotal);
      if (coupon.freeDelivery) {
        deliveryFee = 0;
      }
    }
  }

  const grandTotal = Math.max(0, subtotal - discount) + deliveryFee;

  return {
    items: enrichedItems,
    totalCount,
    subtotal,
    discount,
    deliveryFee,
    grandTotal,
    activeCoupon,
  };
}

function addToCart(itemId) {
  const product = MENU_ITEMS.find((item) => item.id === itemId);
  if (!product) return;

  const existing = state.cart.find((entry) => entry.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: itemId, qty: 1 });
  }

  saveToStorage(STORAGE_KEYS.CART, state.cart);
  renderCart();
  renderMenuItems();
  showToast(`Added "${product.name}" to cart`, 'success');
}

function updateCartQuantity(itemId, delta) {
  const index = state.cart.findIndex((entry) => entry.id === itemId);
  if (index === -1) return;

  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) {
    const removed = MENU_ITEMS.find((i) => i.id === itemId);
    state.cart.splice(index, 1);
    if (removed) showToast(`Removed "${removed.name}" from cart`);
  }

  saveToStorage(STORAGE_KEYS.CART, state.cart);
  renderCart();
  renderMenuItems();
}

function removeFromCart(itemId) {
  const removed = MENU_ITEMS.find((i) => i.id === itemId);
  state.cart = state.cart.filter((entry) => entry.id !== itemId);
  saveToStorage(STORAGE_KEYS.CART, state.cart);
  renderCart();
  renderMenuItems();
  if (removed) showToast(`Removed "${removed.name}" from cart`);
}

function clearCart() {
  state.cart = [];
  state.couponCode = null;
  saveToStorage(STORAGE_KEYS.CART, state.cart);
  saveToStorage(STORAGE_KEYS.COUPON, null);
  renderCart();
  renderMenuItems();
  showToast('Cart cleared');
}

function applyCouponCode(rawCode) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) {
    showToast('Please enter a coupon code', 'error');
    return;
  }

  const coupon = COUPONS[code];
  if (!coupon) {
    showToast(`Invalid coupon "${code}". Try FIRST30, BOGOFEAST, or FREEDEL`, 'error');
    return;
  }

  const { subtotal } = getCartDetails();
  if (subtotal === 0) {
    state.couponCode = code;
    saveToStorage(STORAGE_KEYS.COUPON, code);
    showToast(`Coupon ${code} saved! Add items to cart to redeem it.`, 'success');
    renderCart();
    return;
  }

  if (subtotal < coupon.minOrder) {
    showToast(`${code} requires minimum order of ${formatINR(coupon.minOrder)}`, 'error');
    return;
  }

  state.couponCode = code;
  saveToStorage(STORAGE_KEYS.COUPON, code);
  renderCart();
  showToast(`Coupon ${code} applied (${coupon.label})!`, 'success');
}

// ============================================================================
// 5. RENDERING FUNCTIONS
// ============================================================================

function renderCategories() {
  const container = document.getElementById('categoriesContainer');
  const pillsContainer = document.getElementById('menuCategoryPills');
  if (!container || !pillsContainer) return;

  container.innerHTML = '';
  pillsContainer.innerHTML = '';

  // "All" pill in menu
  const allPill = document.createElement('button');
  allPill.type = 'button';
  allPill.className = `menu-pill ${state.filters.category === 'all' ? 'active' : ''}`;
  allPill.textContent = `All Dishes (${MENU_ITEMS.length})`;
  allPill.addEventListener('click', () => selectCategory('all', false));
  pillsContainer.appendChild(allPill);

  CATEGORIES.forEach((cat) => {
    const count = MENU_ITEMS.filter((item) => item.category === cat.id).length;

    // Category Card
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `category-card ${state.filters.category === cat.id ? 'active' : ''}`;
    card.innerHTML = `
      <div class="category-img-wrap">
        <img src="${cat.image}" alt="${cat.name}" loading="lazy" />
      </div>
      <span class="category-name">${cat.name}</span>
      <span class="category-count">${count} ${count === 1 ? 'dish' : 'dishes'}</span>
    `;
    attachImageFallback(card.querySelector('img'));
    card.addEventListener('click', () => selectCategory(cat.id, true));
    container.appendChild(card);

    // Menu Filter Pill
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = `menu-pill ${state.filters.category === cat.id ? 'active' : ''}`;
    pill.textContent = `${cat.name} (${count})`;
    pill.addEventListener('click', () => selectCategory(cat.id, false));
    pillsContainer.appendChild(pill);
  });
}

function renderRestaurants() {
  const container = document.getElementById('restaurantsContainer');
  if (!container) return;

  let list = [...RESTAURANTS];
  const filter = state.filters.restaurantQuickFilter;

  if (filter === 'top-rated') {
    list = list.filter((r) => r.rating >= 4.6);
  } else if (filter === 'free-delivery') {
    list = list.filter((r) => r.deliveryFee === 0);
  } else if (filter === 'fast') {
    list = list.filter((r) => r.deliveryMins <= 24);
  }

  container.innerHTML = '';

  list.forEach((rest) => {
    const card = document.createElement('article');
    card.className = 'restaurant-card';

    const feeText = rest.deliveryFee === 0 ? 'Free Delivery' : `${formatINR(rest.deliveryFee)} delivery`;

    card.innerHTML = `
      <div class="restaurant-thumb">
        <img src="${rest.image}" alt="${rest.name}" loading="lazy" />
        <span class="restaurant-promo-tag">${rest.promoTag}</span>
      </div>
      <div class="restaurant-body">
        <div class="restaurant-top-row">
          <h3 class="restaurant-name">${rest.name}</h3>
          <span class="rating-pill" aria-label="Rating ${rest.rating} stars">★ ${rest.rating.toFixed(1)}</span>
        </div>
        <p class="restaurant-cuisine">${rest.category} • ${rest.cuisines}</p>
        <div class="restaurant-meta">
          <span>⏱ ${rest.deliveryTime}</span>
          <span class="restaurant-fee">${feeText}</span>
        </div>
        <div class="restaurant-card-footer">
          <span class="price-range">${rest.priceRange}</span>
          <button type="button" class="btn btn-outline btn-sm view-menu-btn" data-rest-id="${rest.id}">
            View Menu
          </button>
        </div>
      </div>
    `;

    attachImageFallback(card.querySelector('img'));
    card.querySelector('.view-menu-btn').addEventListener('click', () => {
      filterByRestaurant(rest.id);
    });
    container.appendChild(card);
  });
}

function getFilteredMenuItems() {
  const query = state.filters.search.trim().toLowerCase();

  let filtered = MENU_ITEMS.filter((item) => {
    if (state.filters.category !== 'all' && item.category !== state.filters.category) {
      return false;
    }
    if (state.filters.restaurantId && item.restaurantId !== state.filters.restaurantId) {
      return false;
    }
    if (state.filters.diet !== 'all' && item.diet !== state.filters.diet) {
      return false;
    }
    if (query) {
      const haystack = `${item.name} ${item.description} ${item.category} ${item.restaurantName}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  if (state.filters.sort === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.filters.sort === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.filters.sort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else {
    filtered.sort((a, b) => Number(b.bestseller) - Number(a.bestseller) || b.rating - a.rating);
  }

  return filtered;
}

function renderMenuItems(withLoadingShimmer = false) {
  const container = document.getElementById('menuContainer');
  const loadingEl = document.getElementById('menuLoadingState');
  const emptyEl = document.getElementById('menuEmptyState');
  const activeFilterBar = document.getElementById('activeFilterBar');
  const activeFilterText = document.getElementById('activeFilterText');
  if (!container || !loadingEl || !emptyEl) return;

  // Update active filter summary bar
  const activeParts = [];
  if (state.filters.restaurantId) {
    const rest = RESTAURANTS.find((r) => r.id === state.filters.restaurantId);
    if (rest) activeParts.push(`Restaurant: ${rest.name}`);
  }
  if (state.filters.category !== 'all') {
    activeParts.push(`Category: ${state.filters.category}`);
  }
  if (state.filters.diet !== 'all') {
    activeParts.push(`Diet: ${state.filters.diet === 'veg' ? 'Pure Veg' : 'Non-Veg'}`);
  }
  if (state.filters.search.trim()) {
    activeParts.push(`Search: "${state.filters.search.trim()}"`);
  }

  if (activeParts.length > 0 && activeFilterBar && activeFilterText) {
    activeFilterBar.classList.remove('hidden');
    activeFilterText.textContent = `Active Filters — ${activeParts.join(' • ')}`;
  } else if (activeFilterBar) {
    activeFilterBar.classList.add('hidden');
  }

  const drawCards = () => {
    const items = getFilteredMenuItems();
    container.innerHTML = '';
    loadingEl.classList.add('hidden');

    if (items.length === 0) {
      container.classList.add('hidden');
      emptyEl.classList.remove('hidden');
      return;
    }

    container.classList.remove('hidden');
    emptyEl.classList.add('hidden');

    items.forEach((item) => {
      const cartEntry = state.cart.find((c) => c.id === item.id);
      const qty = cartEntry ? cartEntry.qty : 0;

      const card = document.createElement('article');
      card.className = 'food-card';
      card.innerHTML = `
        <div class="food-img-wrap">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          ${item.bestseller ? '<span class="food-bestseller">★ Bestseller</span>' : ''}
        </div>
        <div class="food-body">
          <div class="food-badge-row">
            <span class="diet-label ${item.diet}">
              <span class="fssai-box" aria-hidden="true"></span>
              ${item.diet === 'veg' ? 'Veg' : 'Non-Veg'}
            </span>
            <span class="food-rating">★ ${item.rating.toFixed(1)}</span>
          </div>
          <h3 class="food-title">${item.name}</h3>
          <span class="food-restaurant">${item.restaurantName}</span>
          <p class="food-desc">${item.description}</p>
          <div class="food-footer">
            <span class="food-price">${formatINR(item.price)}</span>
            <div class="food-action-slot"></div>
          </div>
        </div>
      `;

      attachImageFallback(card.querySelector('img'));

      const actionSlot = card.querySelector('.food-action-slot');
      if (qty > 0) {
        const stepper = document.createElement('div');
        stepper.className = 'qty-stepper';
        stepper.innerHTML = `
          <button type="button" aria-label="Decrease quantity">−</button>
          <span>${qty}</span>
          <button type="button" aria-label="Increase quantity">+</button>
        `;
        const [decBtn, , incBtn] = stepper.children;
        decBtn.addEventListener('click', () => updateCartQuantity(item.id, -1));
        incBtn.addEventListener('click', () => updateCartQuantity(item.id, 1));
        actionSlot.appendChild(stepper);
      } else {
        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'btn btn-primary btn-sm';
        addBtn.textContent = 'Add to Cart';
        addBtn.addEventListener('click', () => addToCart(item.id));
        actionSlot.appendChild(addBtn);
      }

      container.appendChild(card);
    });
  };

  if (withLoadingShimmer) {
    container.classList.add('hidden');
    emptyEl.classList.add('hidden');
    loadingEl.classList.remove('hidden');
    setTimeout(drawCards, 220);
  } else {
    drawCards();
  }
}

function renderCart() {
  const { items, totalCount, subtotal, discount, deliveryFee, grandTotal, activeCoupon } = getCartDetails();

  const navBadge = document.getElementById('navCartCount');
  const drawerPill = document.getElementById('drawerItemCount');
  const emptyState = document.getElementById('emptyCartState');
  const listEl = document.getElementById('cartItemsList');
  const footerEl = document.getElementById('cartDrawerFooter');

  if (navBadge) navBadge.textContent = String(totalCount);
  if (drawerPill) drawerPill.textContent = `${totalCount} ${totalCount === 1 ? 'item' : 'items'}`;

  if (!emptyState || !listEl || !footerEl) return;

  if (items.length === 0) {
    emptyState.classList.remove('hidden');
    listEl.classList.add('hidden');
    footerEl.classList.add('hidden');
    listEl.innerHTML = '';
    return;
  }

  emptyState.classList.add('hidden');
  listEl.classList.remove('hidden');
  footerEl.classList.remove('hidden');
  listEl.innerHTML = '';

  items.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'cart-item-row';
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
      <div class="cart-item-info">
        <span class="cart-item-title">${item.name}</span>
        <span class="cart-item-unit">${formatINR(item.price)} × ${item.qty} = <strong>${formatINR(item.lineTotal)}</strong></span>
      </div>
      <div class="cart-item-controls">
        <div class="qty-stepper">
          <button type="button" aria-label="Decrease quantity">−</button>
          <span>${item.qty}</span>
          <button type="button" aria-label="Increase quantity">+</button>
        </div>
        <button type="button" class="remove-item-btn">Remove</button>
      </div>
    `;
    attachImageFallback(row.querySelector('img'));
    const [decBtn, , incBtn] = row.querySelectorAll('.qty-stepper > *');
    decBtn.addEventListener('click', () => updateCartQuantity(item.id, -1));
    incBtn.addEventListener('click', () => updateCartQuantity(item.id, 1));
    row.querySelector('.remove-item-btn').addEventListener('click', () => removeFromCart(item.id));
    listEl.appendChild(row);
  });

  // Coupon Display
  const appliedRow = document.getElementById('appliedCouponRow');
  const appliedText = document.getElementById('appliedCouponText');
  if (activeCoupon && appliedRow && appliedText) {
    appliedRow.classList.remove('hidden');
    appliedText.textContent = `✓ ${activeCoupon.code} applied (${activeCoupon.label})`;
  } else if (appliedRow) {
    appliedRow.classList.add('hidden');
  }

  // Totals
  document.getElementById('cartSubtotal').textContent = formatINR(subtotal);
  const discountRow = document.getElementById('cartDiscountRow');
  const discountEl = document.getElementById('cartDiscount');
  if (discount > 0 && discountRow && discountEl) {
    discountRow.classList.remove('hidden');
    discountEl.textContent = `-${formatINR(discount)}`;
  } else if (discountRow) {
    discountRow.classList.add('hidden');
  }

  document.getElementById('cartDeliveryFee').textContent = deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee);
  document.getElementById('cartGrandTotal').textContent = formatINR(grandTotal);
}

function renderTrackOrder() {
  const card = document.getElementById('trackOrderCard');
  if (!card) return;

  const order = state.orders.find((o) => o.id === state.activeTrackOrderId) || state.orders[0];
  if (!order) {
    card.innerHTML = '<p>No orders found yet. Place an order to track it live!</p>';
    return;
  }

  const currentStage = ORDER_STAGES[order.stageIndex] || ORDER_STAGES[0];
  const stepsHtml = ORDER_STAGES.map((stage, idx) => {
    const cls = idx < order.stageIndex ? 'completed' : idx === order.stageIndex ? 'current' : '';
    const icon = idx < order.stageIndex ? '✓' : idx + 1;
    return `
      <div class="track-step ${cls}">
        <div class="track-step-circle">${icon}</div>
        <strong>${stage.title}</strong>
        <span>${stage.desc}</span>
      </div>
    `;
  }).join('');

  card.innerHTML = `
    <div class="track-header-row">
      <div>
        <span class="section-kicker">Order ${order.id}</span>
        <h3>Status: ${currentStage.title}</h3>
        <p class="modal-subtitle">${order.itemsSummary}</p>
      </div>
      <div>
        <strong>${formatINR(order.total)}</strong> • <span>${order.paymentMethod}</span>
      </div>
    </div>

    <div class="track-steps">${stepsHtml}</div>

    <div class="track-footer-row">
      <span>Delivering to: <strong>${order.address}</strong></span>
      <button type="button" class="btn btn-outline btn-sm" id="simulateNextStageBtn" ${order.stageIndex >= ORDER_STAGES.length - 1 ? 'disabled' : ''}>
        ${order.stageIndex >= ORDER_STAGES.length - 1 ? 'Order Delivered ✓' : 'Simulate Next Stage →'}
      </button>
    </div>
  `;

  const simBtn = document.getElementById('simulateNextStageBtn');
  if (simBtn && order.stageIndex < ORDER_STAGES.length - 1) {
    simBtn.addEventListener('click', () => {
      order.stageIndex += 1;
      saveToStorage(STORAGE_KEYS.ORDERS, state.orders);
      renderTrackOrder();
      showToast(`Order ${order.id}: ${ORDER_STAGES[order.stageIndex].title}`, 'success');
    });
  }
}

// ============================================================================
// 6. FILTERING & NAVIGATION ACTIONS
// ============================================================================

function selectCategory(categoryId, shouldScroll = true) {
  state.filters.category = state.filters.category === categoryId && categoryId !== 'all' ? 'all' : categoryId;
  state.filters.restaurantId = null;
  renderCategories();
  renderMenuItems(true);
  if (shouldScroll) {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  }
}

function filterByRestaurant(restaurantId) {
  state.filters.restaurantId = restaurantId;
  state.filters.category = 'all';
  renderCategories();
  renderMenuItems(true);
  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
}

function resetAllFilters() {
  state.filters.category = 'all';
  state.filters.restaurantId = null;
  state.filters.search = '';
  state.filters.diet = 'all';
  state.filters.sort = 'recommended';

  const heroSearch = document.getElementById('heroSearchInput');
  const menuSearch = document.getElementById('menuSearchInput');
  const sortSelect = document.getElementById('menuSortSelect');
  if (heroSearch) heroSearch.value = '';
  if (menuSearch) menuSearch.value = '';
  if (sortSelect) sortSelect.value = 'recommended';

  document.querySelectorAll('.diet-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.diet === 'all');
  });

  renderCategories();
  renderMenuItems(false);
}

// ============================================================================
// 7. DRAWERS & MODALS
// ============================================================================

function openCartDrawer() {
  document.getElementById('cartBackdrop')?.classList.remove('hidden');
  const drawer = document.getElementById('cartDrawer');
  drawer?.classList.add('open');
  drawer?.setAttribute('aria-hidden', 'false');
}

function closeCartDrawer() {
  document.getElementById('cartBackdrop')?.classList.add('hidden');
  const drawer = document.getElementById('cartDrawer');
  drawer?.classList.remove('open');
  drawer?.setAttribute('aria-hidden', 'true');
}

function openModal(modalId) {
  document.getElementById(modalId)?.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
  document.getElementById(modalId)?.classList.add('hidden');
  document.body.style.overflow = '';
}

function openCheckoutModal() {
  const { items, subtotal, discount, deliveryFee, grandTotal } = getCartDetails();
  if (items.length === 0) {
    showToast('Your cart is empty. Add items before checking out.', 'error');
    return;
  }

  closeCartDrawer();

  // Reset views
  document.getElementById('checkoutForm')?.classList.remove('hidden');
  document.getElementById('orderSuccessView')?.classList.add('hidden');

  // Pre-fill user details if signed in
  if (state.user) {
    const nameEl = document.getElementById('checkoutName');
    const phoneEl = document.getElementById('checkoutPhone');
    if (nameEl && !nameEl.value) nameEl.value = state.user.name || '';
    if (phoneEl && !phoneEl.value && state.user.phone) phoneEl.value = state.user.phone;
  }

  // Populate summary
  const summaryList = document.getElementById('checkoutSummaryItems');
  if (summaryList) {
    summaryList.innerHTML = items
      .map(
        (item) => `
        <div class="checkout-item-line">
          <span>${item.qty}× ${item.name}</span>
          <strong>${formatINR(item.lineTotal)}</strong>
        </div>`
      )
      .join('');
  }

  document.getElementById('checkoutSubtotal').textContent = formatINR(subtotal);
  const discRow = document.getElementById('checkoutDiscountRow');
  if (discount > 0 && discRow) {
    discRow.classList.remove('hidden');
    document.getElementById('checkoutDiscount').textContent = `-${formatINR(discount)}`;
  } else if (discRow) {
    discRow.classList.add('hidden');
  }
  document.getElementById('checkoutDelivery').textContent = deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee);
  document.getElementById('checkoutTotal').textContent = formatINR(grandTotal);

  openModal('checkoutModal');
}

// ============================================================================
// 8. AUTHENTICATION & FORM VALIDATION
// ============================================================================

function updateAuthUI() {
  const desktopBtn = document.getElementById('authBtn');
  const mobileBtn = document.getElementById('mobileAuthBtn');

  if (state.user) {
    const firstName = state.user.name.split(' ')[0];
    if (desktopBtn) desktopBtn.textContent = `Hi, ${firstName} • Logout`;
    if (mobileBtn) mobileBtn.textContent = `Hi, ${firstName} • Logout`;
  } else {
    if (desktopBtn) desktopBtn.textContent = 'Login / Sign Up';
    if (mobileBtn) mobileBtn.textContent = 'Login / Sign Up';
  }
}

function handleAuthButtonClick() {
  if (state.user) {
    state.user = null;
    saveToStorage(STORAGE_KEYS.USER, null);
    updateAuthUI();
    showToast('Signed out of FoodExpress');
  } else {
    openModal('authModal');
  }
}

function setFieldError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const errEl = document.getElementById(errorId);
  if (input) input.classList.toggle('invalid', Boolean(message));
  if (errEl) errEl.textContent = message || '';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidIndianPhone(phone) {
  return /^[6-9]\d{9}$/.test(phone);
}

function bindAuthForms() {
  const loginTab = document.getElementById('loginTabBtn');
  const signupTab = document.getElementById('signupTabBtn');
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  loginTab?.addEventListener('click', () => {
    loginTab.classList.add('active');
    signupTab?.classList.remove('active');
    loginForm?.classList.remove('hidden');
    signupForm?.classList.add('hidden');
  });

  signupTab?.addEventListener('click', () => {
    signupTab.classList.add('active');
    loginTab?.classList.remove('active');
    signupForm?.classList.remove('hidden');
    loginForm?.classList.add('hidden');
  });

  document.querySelectorAll('.toggle-pass-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      const isPass = target.type === 'password';
      target.type = isPass ? 'text' : 'password';
      btn.textContent = isPass ? 'Hide' : 'Show';
    });
  });

  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    let valid = true;

    if (!isValidEmail(email)) {
      setFieldError('loginEmail', 'loginEmailError', 'Enter a valid email address.');
      valid = false;
    } else {
      setFieldError('loginEmail', 'loginEmailError', '');
    }

    if (password.length < 6) {
      setFieldError('loginPassword', 'loginPasswordError', 'Password must be at least 6 characters.');
      valid = false;
    } else {
      setFieldError('loginPassword', 'loginPasswordError', '');
    }

    if (!valid) return;

    const derivedName = email.split('@')[0].replace(/[._-]+/g, ' ');
    const displayName = derivedName.charAt(0).toUpperCase() + derivedName.slice(1);
    state.user = { name: displayName, email };
    saveToStorage(STORAGE_KEYS.USER, state.user);
    updateAuthUI();
    closeModal('authModal');
    loginForm.reset();
    showToast(`Welcome back, ${displayName}!`, 'success');
  });

  signupForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const phone = document.getElementById('signupPhone').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;
    let valid = true;

    if (name.length < 2) {
      setFieldError('signupName', 'signupNameError', 'Please enter your full name.');
      valid = false;
    } else {
      setFieldError('signupName', 'signupNameError', '');
    }

    if (!isValidEmail(email)) {
      setFieldError('signupEmail', 'signupEmailError', 'Enter a valid email address.');
      valid = false;
    } else {
      setFieldError('signupEmail', 'signupEmailError', '');
    }

    if (!isValidIndianPhone(phone)) {
      setFieldError('signupPhone', 'signupPhoneError', 'Enter a valid 10-digit mobile number.');
      valid = false;
    } else {
      setFieldError('signupPhone', 'signupPhoneError', '');
    }

    if (password.length < 6) {
      setFieldError('signupPassword', 'signupPasswordError', 'Minimum 6 characters required.');
      valid = false;
    } else {
      setFieldError('signupPassword', 'signupPasswordError', '');
    }

    if (confirm !== password || !confirm) {
      setFieldError('signupConfirm', 'signupConfirmError', 'Passwords do not match.');
      valid = false;
    } else {
      setFieldError('signupConfirm', 'signupConfirmError', '');
    }

    if (!valid) return;

    state.user = { name, email, phone };
    saveToStorage(STORAGE_KEYS.USER, state.user);
    updateAuthUI();
    closeModal('authModal');
    signupForm.reset();
    showToast(`Account created! Welcome to FoodExpress, ${name.split(' ')[0]}!`, 'success');
  });
}

function bindCheckoutForm() {
  const form = document.getElementById('checkoutForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('checkoutName').value.trim();
    const phone = document.getElementById('checkoutPhone').value.trim();
    const address = document.getElementById('checkoutAddress').value.trim();
    const paymentMethod = form.querySelector('input[name="paymentMethod"]:checked')?.value || 'UPI (Demo)';

    let valid = true;
    if (name.length < 2) {
      setFieldError('checkoutName', 'checkoutNameError', 'Please enter recipient name.');
      valid = false;
    } else {
      setFieldError('checkoutName', 'checkoutNameError', '');
    }

    if (!isValidIndianPhone(phone)) {
      setFieldError('checkoutPhone', 'checkoutPhoneError', 'Enter a valid 10-digit mobile number.');
      valid = false;
    } else {
      setFieldError('checkoutPhone', 'checkoutPhoneError', '');
    }

    if (address.length < 10) {
      setFieldError('checkoutAddress', 'checkoutAddressError', 'Please enter complete delivery address with street & pincode.');
      valid = false;
    } else {
      setFieldError('checkoutAddress', 'checkoutAddressError', '');
    }

    if (!valid) return;

    const { items, grandTotal } = getCartDetails();
    const orderId = `FE-${Math.floor(10000 + Math.random() * 90000)}`;
    const itemsSummary = items.map((i) => `${i.qty}× ${i.name}`).join(', ');

    const newOrder = {
      id: orderId,
      customerName: name,
      phone,
      address,
      total: grandTotal,
      paymentMethod,
      stageIndex: 0,
      createdAt: 'Just now',
      itemsSummary,
    };

    state.orders.unshift(newOrder);
    state.activeTrackOrderId = orderId;
    saveToStorage(STORAGE_KEYS.ORDERS, state.orders);

    // Clear cart after demo order placement
    state.cart = [];
    state.couponCode = null;
    saveToStorage(STORAGE_KEYS.CART, state.cart);
    saveToStorage(STORAGE_KEYS.COUPON, null);

    renderCart();
    renderMenuItems();
    renderTrackOrder();

    document.getElementById('checkoutForm').classList.add('hidden');
    document.getElementById('orderSuccessView').classList.remove('hidden');
    document.getElementById('confirmedOrderId').textContent = orderId;
    document.getElementById('orderSuccessMessage').textContent = `Thanks ${name}! Your demo order (${formatINR(grandTotal)} via ${paymentMethod}) is confirmed.`;
    form.reset();
    showToast(`Order ${orderId} placed successfully!`, 'success');
  });

  document.getElementById('trackConfirmedOrderBtn')?.addEventListener('click', () => {
    closeModal('checkoutModal');
    document.getElementById('track-order')?.scrollIntoView({ behavior: 'smooth' });
  });
}

// ============================================================================
// 9. EVENT LISTENERS & INITIALIZATION
// ============================================================================

function bindEvents() {
  // Sticky navbar shadow on scroll
  window.addEventListener('scroll', () => {
    document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 12);
  });

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  mobileMenuBtn?.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav?.classList.remove('open');
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Navbar search button focuses search input
  document.getElementById('navSearchBtn')?.addEventListener('click', () => {
    const heroSearch = document.getElementById('heroSearchInput');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => heroSearch?.focus(), 300);
  });

  // Location & Hero search bar
  const locationInput = document.getElementById('locationInput');
  const savedLoc = loadFromStorage(STORAGE_KEYS.LOCATION, null);
  if (savedLoc && locationInput) {
    locationInput.value = savedLoc;
    document.getElementById('activeLocationLabel').textContent = savedLoc.split(',')[0];
  }

  locationInput?.addEventListener('change', () => {
    const val = locationInput.value.trim() || 'Indiranagar, Bengaluru';
    saveToStorage(STORAGE_KEYS.LOCATION, val);
    document.getElementById('activeLocationLabel').textContent = val.split(',')[0];
    showToast(`Delivery location updated to ${val}`);
  });

  document.getElementById('detectLocationBtn')?.addEventListener('click', () => {
    const cities = ['Indiranagar, Bengaluru', 'Bandra West, Mumbai', 'Connaught Place, New Delhi', 'Jubilee Hills, Hyderabad'];
    const current = locationInput?.value || '';
    const next = cities[(cities.indexOf(current) + 1) % cities.length];
    if (locationInput) locationInput.value = next;
    saveToStorage(STORAGE_KEYS.LOCATION, next);
    document.getElementById('activeLocationLabel').textContent = next.split(',')[0];
    showToast(`Detected area: ${next}`, 'success');
  });

  const syncSearch = (value) => {
    state.filters.search = value;
    const heroSearch = document.getElementById('heroSearchInput');
    const menuSearch = document.getElementById('menuSearchInput');
    if (heroSearch && heroSearch.value !== value) heroSearch.value = value;
    if (menuSearch && menuSearch.value !== value) menuSearch.value = value;
    renderMenuItems(false);
  };

  document.getElementById('heroSearchInput')?.addEventListener('input', (e) => syncSearch(e.target.value));
  document.getElementById('menuSearchInput')?.addEventListener('input', (e) => syncSearch(e.target.value));

  document.getElementById('heroSearchForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const loc = locationInput?.value.trim();
    if (loc) {
      saveToStorage(STORAGE_KEYS.LOCATION, loc);
      document.getElementById('activeLocationLabel').textContent = loc.split(',')[0];
    }
    renderMenuItems(true);
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Category & filter resets
  document.getElementById('resetCategoryBtn')?.addEventListener('click', () => selectCategory('all', false));
  document.getElementById('clearAllFiltersBtn')?.addEventListener('click', resetAllFilters);
  document.getElementById('emptyResetFiltersBtn')?.addEventListener('click', resetAllFilters);

  // Restaurant quick filter chips
  document.querySelectorAll('[data-rest-filter]').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('[data-rest-filter]').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      state.filters.restaurantQuickFilter = chip.dataset.restFilter;
      renderRestaurants();
    });
  });

  // Diet toggle & sort
  document.querySelectorAll('.diet-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.diet-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.filters.diet = btn.dataset.diet;
      renderMenuItems(true);
    });
  });

  document.getElementById('menuSortSelect')?.addEventListener('change', (e) => {
    state.filters.sort = e.target.value;
    renderMenuItems(false);
  });

  // Offers quick apply buttons
  document.querySelectorAll('.apply-offer-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyCouponCode(btn.dataset.coupon);
      openCartDrawer();
    });
  });

  // Cart drawer controls
  document.getElementById('openCartBtn')?.addEventListener('click', openCartDrawer);
  document.getElementById('closeCartBtn')?.addEventListener('click', closeCartDrawer);
  document.getElementById('cartBackdrop')?.addEventListener('click', closeCartDrawer);
  document.getElementById('browseMenuFromCartBtn')?.addEventListener('click', () => {
    closeCartDrawer();
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('clearCartBtn')?.addEventListener('click', clearCart);
  document.getElementById('proceedCheckoutBtn')?.addEventListener('click', openCheckoutModal);

  // Coupon form inside cart drawer
  document.getElementById('couponForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('couponInput');
    applyCouponCode(input?.value);
    if (input) input.value = '';
  });

  document.getElementById('removeCouponBtn')?.addEventListener('click', () => {
    state.couponCode = null;
    saveToStorage(STORAGE_KEYS.COUPON, null);
    renderCart();
    showToast('Coupon removed');
  });

  // Auth triggers
  document.getElementById('authBtn')?.addEventListener('click', handleAuthButtonClick);
  document.getElementById('mobileAuthBtn')?.addEventListener('click', () => {
    mobileNav?.classList.remove('open');
    handleAuthButtonClick();
  });

  // Modal close buttons & backdrop clicks
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  // Track order lookup
  document.getElementById('trackLookupForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = document.getElementById('trackOrderIdInput')?.value.trim().toUpperCase();
    const found = state.orders.find((o) => o.id === val);
    if (!found) {
      showToast(`Order "${val}" not found. Try ${state.orders[0]?.id || 'FE-84921'}`, 'error');
      return;
    }
    state.activeTrackOrderId = found.id;
    renderTrackOrder();
    showToast(`Showing live status for ${found.id}`, 'success');
  });

  // Contact form
  document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const msg = document.getElementById('contactMessage').value.trim();
    if (name.length < 2 || !isValidEmail(email) || msg.length < 5) {
      showToast('Please fill in your name, valid email, and message.', 'error');
      return;
    }
    e.target.reset();
    showToast('Thank you! Our support team will reply within 2 hours.', 'success');
  });

  // Legal modals (Privacy & Terms)
  document.querySelectorAll('[data-legal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.legal;
      const titleEl = document.getElementById('legalModalTitle');
      const bodyEl = document.getElementById('legalModalBody');
      if (!titleEl || !bodyEl) return;

      if (type === 'privacy') {
        titleEl.textContent = 'Privacy Policy';
        bodyEl.innerHTML = `
          <p><strong>FoodExpress Privacy Commitment:</strong> We respect your privacy. In this web application, cart items, sample orders, and demo profile details are stored locally inside your browser's <code>localStorage</code>.</p>
          <p>No personal data, payment credentials, or location telemetry is transmitted to external servers.</p>
        `;
      } else {
        titleEl.textContent = 'Terms and Conditions';
        bodyEl.innerHTML = `
          <p><strong>Demo Platform Terms:</strong> FoodExpress is a showcase food delivery web platform inspired by modern Indian ordering experiences.</p>
          <p>All restaurant listings, ₹ prices, promotional coupon codes, and checkout steps run locally in demo mode. No real payments are processed and no physical deliveries are dispatched.</p>
        `;
      }
      openModal('legalModal');
    });
  });

  // Escape key closes open drawer or modal
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeCartDrawer();
    ['checkoutModal', 'authModal', 'legalModal'].forEach(closeModal);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  renderRestaurants();
  renderMenuItems(false);
  renderCart();
  renderTrackOrder();
  updateAuthUI();
  bindAuthForms();
  bindCheckoutForm();
  bindEvents();
});
