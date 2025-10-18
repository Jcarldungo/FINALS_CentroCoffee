<template>
  <nav>
    <router-link to="/">
      <img src="@/assets/images/centro-logo.png" alt="Centro Café Logo" class="logo" />
    </router-link>
    <ul>
      <li><router-link to="/">Home</router-link></li>
      <li><router-link to="/about">About</router-link></li>
      <li><router-link to="/menu">Menu</router-link></li>
      <li><router-link to="/feature">Feature</router-link></li>
      <li><router-link to="/contact">Contact</router-link></li>
    </ul>
    <div class="nav-actions">
      <router-link to="/cart" class="cart-link">
        Cart ({{ cartItemCount }})
      </router-link>

      <div v-if="auth.user" class="user-dropdown">
        <router-link to="/profile" class="user-btn">Welcome, {{ auth.user.username }}</router-link>
        <div class="dropdown-content">
          <a @click="logout">Logout</a>
        </div>
      </div>

      <div v-else class="auth-buttons">
        <router-link to="/signin" class="auth-btn">Sign In</router-link>
        <router-link to="/signup" class="auth-btn signup">Sign Up</router-link>
      </div>
    </div>
  </nav>
</template>

<script>
import { cart } from '@/store/cart.js';
import { auth } from '@/store/auth.js';

export default {
  name: 'TheNavbar',
  data() {
    return {
      auth: auth,
      cart: cart,
    };
  },
  computed: {
    cartItemCount() {
      return this.cart.items.reduce((count, item) => count + item.quantity, 0);
    }
  },
  methods: {
    logout() {
      auth.logout();
      cart.clearCart();
      this.$router.push('/signin');
    }
  }
};
</script>

<style scoped>
/* Keep your existing styles for nav, .logo, ul, li a */

.nav-actions {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.cart-link {
  font-weight: bold;
  text-decoration: none;
  color: #333;
}

.auth-buttons {
  display: flex;
  gap: 0.5rem;
}

.auth-btn {
  text-decoration: none;
  font-weight: 600;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  border: 2px solid transparent;
  transition: all 0.3s ease;
  color: #d62828;
}
.auth-btn.signup {
  background-color: #d62828;
  color: #fff;
}

/* --- New Dropdown Styles --- */
.user-dropdown {
  position: relative;
  display: inline-block;
}

.user-btn {
  background-color: #d62828;
  color: white;
  padding: 0.6rem 1.2rem;
  font-size: 0.9rem;
  font-weight: bold;
  border: none;
  border-radius: 20px;
  cursor: pointer;
}

.dropdown-content {
  display: none;
  position: absolute;
  background-color: #f9f9f9;
  min-width: 160px;
  box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2);
  z-index: 1;
  border-radius: 5px;
  overflow: hidden;
  right: 0;
}

.dropdown-content a {
  color: black;
  padding: 12px 16px;
  text-decoration: none;
  display: block;
  cursor: pointer;
}

.dropdown-content a:hover {
  background-color: #f1f1f1;
}

.user-dropdown:hover .dropdown-content {
  display: block;
}
</style>