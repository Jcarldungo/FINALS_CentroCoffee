import { reactive, watch } from 'vue';
import { auth } from './auth.js';

export const cart = reactive({
  items: [],

  loadCart() {
    const savedCart = localStorage.getItem(`cart_${auth.user?.username}`);
    this.items = savedCart ? JSON.parse(savedCart) : [];
  },

  saveCart() {
    if (auth.user) {
      localStorage.setItem(`cart_${auth.user.username}`, JSON.stringify(this.items));
    }
  },

  addItem(product) {
    const existingItem = this.items.find(item => item._id === product._id);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.items.push({ ...product, quantity: 1 });
    }
    this.saveCart();
    alert(`${product.name} has been added to your cart!`);
  },

  clearCart() {
    this.items = [];
    this.saveCart();
  }
});

// Watch for changes in the user state
watch(() => auth.user, () => {
  cart.loadCart();
});

// Load the initial cart
cart.loadCart();