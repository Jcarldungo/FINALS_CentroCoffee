<template>
  <div>
    <header class="hero" :style="heroStyle">
      <div class="hero-text">
        <h1>Our Menu</h1>
        <p>Freshly prepared just for you.</p>
      </div>
    </header>

    <main class="menu-container">
      <div class="filter-controls">
        <select v-model="selectedCategory">
          <option value="all">All Categories</option>
          <option v-for="category in categories" :key="category._id" :value="category._id">
            {{ category.name }}
          </option>
        </select>
        <input type="text" v-model="searchTerm" placeholder="Search for food...">
      </div>

      <div class="menu-grid">
        <div v-for="item in filteredMenuItems" :key="item._id" class="menu-card">
          <img :src="item.imageUrl" :alt="item.name" class="menu-card-img">
          <div class="menu-card-body">
            <h3>{{ item.name }}</h3>
            <p>Enjoy our delicious {{ item.name }}, crafted with the finest ingredients.</p>
            <div class="price">₱{{ item.price }}</div>
            <div class="stars">
              <span v-for="n in 5" :key="n" @click="rateProduct(item, n)" class="star-rating">★</span>
            </div>
            <button @click="addToCart(item)" class="btn-order">Add to Cart</button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import heroImage from '@/assets/images/cafe-bg.jpeg';
import axios from 'axios';
import { cart } from '@/store/cart.js';
import { auth } from '@/store/auth.js';

export default {
  name: 'MenuView',
  data() {
    return {
      menuItems: [],
      categories: [],
      selectedCategory: 'all',
      searchTerm: '',
    };
  },
  computed: {
    heroStyle() {
      return { backgroundImage: `url(${heroImage})` };
    },
    filteredMenuItems() {
      let items = this.menuItems;
      if (this.selectedCategory !== 'all') {
        items = items.filter(item => item.category && item.category._id === this.selectedCategory);
      }
      if (this.searchTerm.trim() !== '') {
        items = items.filter(item => 
          item.name.toLowerCase().includes(this.searchTerm.toLowerCase())
        );
      }
      return items;
    }
  },
  async created() {
    await this.fetchMenuItems();
    await this.fetchCategories();
  },
  methods: {
    async fetchMenuItems() {
      try {
        const response = await axios.get('/api/products');
        this.menuItems = response.data;
      } catch (error) {
        console.error('Error fetching menu items:', error);
      }
    },
    async fetchCategories() {
      try {
        const response = await axios.get('/api/categories');
        this.categories = response.data;
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    },
    addToCart(item) {
      if (!auth.user) {
        alert('You must be signed in to add items to your cart.');
        this.$router.push('/signin');
      } else {
        cart.addItem(item);
      }
    },
    async rateProduct(item, rating) {
      if (!auth.user) {
        alert('You must be signed in to rate a product.');
        return this.$router.push('/signin');
      }
      try {
        await axios.post(`/api/products/${item._id}/rate`, { rating });
        alert(`You rated ${item.name} ${rating} stars!`);
      } catch (error) {
        console.error('Rating submission error:', error);
        alert('Failed to submit rating.');
      }
    }
  }
};
</script>

<style scoped>
.filter-controls {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 3rem;
}
.filter-controls select, .filter-controls input {
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 1rem;
}
.stars {
  margin-bottom: 1rem;
}
.star-rating {
  cursor: pointer;
  color: #ccc;
  font-size: 1.5rem;
  transition: color 0.2s;
}
.star-rating:hover,
.star-rating:hover ~ .star-rating {
  color: #f39c12;
}
</style>