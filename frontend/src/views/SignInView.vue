<template>
  <main class="auth-container">
    <div class="auth-form">
      <h2>Welcome Back!</h2>
      <p>Sign in to continue.</p>
      <form @submit.prevent="handleSignIn">
        <label>Username
          <input v-model="username" type="text" placeholder="Enter your username" required>
        </label>
        <label>Password
          <input v-model="password" type="password" placeholder="Enter your password" required>
        </label>
        <button type="submit" class="btn">Sign In</button>
        <p class="auth-switch">Don't have an account? <router-link to="/signup">Sign Up</router-link></p>
      </form>
    </div>
  </main>
</template>

<script>
import axios from 'axios';
import { auth } from '@/store/auth.js';

export default {
  name: 'SignInView',
  data() {
    return {
      username: '',
      password: '',
    };
  },
  methods: {
    handleSignIn() {
      const credentials = {
        username: this.username,
        password: this.password,
      };
      axios.post('/api/signin', credentials)
        .then(response => {
          // Set the logged-in user in the global auth store
          auth.setUser(response.data.user);
          this.$router.push('/'); // Redirect to homepage
        })
        .catch(error => {
          if (error.response && error.response.data && error.response.data.error) {
            alert('Error: ' + error.response.data.error);
          } else {
            alert('An unexpected error occurred. Please try again.');
          }
          console.error('Sign in error:', error);
        });
    }
  }
};
</script>