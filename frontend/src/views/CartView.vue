<template>
  <main class="content-wrapper">
    <h2>Your Shopping Cart</h2>
    <div v-if="cart.items.length === 0" class="cart-empty">
      <p>Your cart is empty.</p>
      <router-link to="/menu" class="btn-back">Back to Menu</router-link>
    </div>
    <div v-else>
      <div class="cart-items">
        <div v-for="item in cart.items" :key="item._id" class="cart-item">
          <img :src="item.imageUrl" :alt="item.name" class="cart-item-img">
          <div class="cart-item-details">
            <h3>{{ item.name }}</h3>
            <p>Price: ₱{{ item.price }}</p>
            <div class="cart-item-quantity">
              <label>Quantity:</label>
              <input v-model.number="item.quantity" type="number" min="1" @change="cart.saveCart()">
            </div>
          </div>
          <div class="cart-item-total">
            ₱{{ item.price * item.quantity }}
          </div>
        </div>
      </div>

      <div class="checkout-form">
        <h3>Customer Details</h3>
        <label>Email:</label>
        <input v-model="email" type="email" placeholder="Your email for confirmation" required>
        <label>Delivery Address:</label>
        <input v-model="address" type="text" placeholder="Your full address" required>
        <label>Payment Method:</label>
        <select v-model="paymentMethod">
          <option value="cod">Cash on Delivery (COD)</option>
          <option value="gcash">GCash</option>
        </select>
      </div>

      <div class="cart-summary">
        <h3>Total: ₱{{ cartTotal }}</h3>
        <div class="summary-buttons">
          <router-link to="/menu" class="btn-back">Back to Menu</router-link>
          <button @click="showOrderSummary" class="btn-checkout">Proceed to Checkout</button>
        </div>
      </div>
    </div>

    <div v-if="showSummaryModal" class="summary-modal">
      <div class="modal-content">
        <h2>Order Summary</h2>
        <div class="summary-details">
          <p><strong>Items:</strong></p>
          <ul>
            <li v-for="item in cart.items" :key="item._id">{{ item.quantity }}x {{ item.name }}</li>
          </ul>
          <hr>
          <p><strong>Total:</strong> ₱{{ cartTotal }}</p>
          <p><strong>Email:</strong> {{ email }}</p>
          <p><strong>Address:</strong> {{ address }}</p>
          <p><strong>Payment Method:</strong> {{ paymentMethod }}</p>
        </div>
        <div class="summary-buttons">
          <button @click="showSummaryModal = false" class="btn-back">Cancel</button>
          <button @click="placeOrder" class="btn-checkout">Confirm Order</button>
        </div>
      </div>
    </div>
  </main>
</template>

<script>
import { cart } from '@/store/cart.js';
import { auth } from '@/store/auth.js';
import axios from 'axios';

export default {
  name: 'CartView',
  data() {
    return {
      cart: cart,
      email: '',
      address: '',
      paymentMethod: 'cod',
      showSummaryModal: false,
    };
  },
  computed: {
    cartTotal() {
      return this.cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
  },
  methods: {
    showOrderSummary() {
      if (!this.email || !this.address) {
        alert('Please fill in your email and address.');
        return;
      }
      this.showSummaryModal = true;
    },
    placeOrder() {
      if (!auth.user) {
        alert('Please sign in to place an order.');
        this.$router.push('/signin');
        return;
      }
      const orderData = {
        user: auth.user.id, // Correct key is 'user'
        items: this.cart.items.map(item => ({ productId: item._id, quantity: item.quantity })),
        totalPrice: this.cartTotal,
        address: this.address,
      };

      axios.post('/api/orders', orderData)
        .then(response => {
          console.log('Order created:', response.data);
          alert('Order placed successfully!');
          cart.clearCart();
          this.showSummaryModal = false;
          this.$router.push('/profile');
        })
        .catch(error => {
          console.error('Error placing order:', error);
          alert('Failed to place order. Please try again.');
        });
    }
  }
};
</script>

<style scoped>
/* Your existing styles */
</style>