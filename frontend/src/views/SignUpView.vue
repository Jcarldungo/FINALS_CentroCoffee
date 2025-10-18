<template>
  <main class="auth-container">
    <div class="auth-form">
      <h2>Create Your Account</h2>
      <p>Join the Centro Café community!</p>
      <form @submit.prevent="handleSignUp">
        <label>Full Name
          <input v-model="fullName" type="text" placeholder="Enter your full name" required>
        </label>
        <label>Username
          <input v-model="username" type="text" placeholder="Create a username" required>
        </label>
        <label>Password
          <input v-model="password" type="password" placeholder="Create a strong password" required>
        </label>
        <button type="submit" class="btn">Sign Up</button>
        <p class="auth-switch">Already have an account? <router-link to="/signin">Sign In</router-link></p>
      </form>
    </div>
  </main>
</template>

<script>
import axios from 'axios';

export default {
  name: 'SignUpView',
  data() {
    return {
      fullName: '',
      username: '',
      password: '',
    };
  },
  methods: {
    handleSignUp() {
      const newUser = {
        fullName: this.fullName,
        username: this.username,
        password: this.password,
      };
      axios.post('/api/signup', newUser)
        .then(response => {
          console.log('Sign up successful:', response.data);
          alert('Account created successfully! Please sign in.');
          this.$router.push('/signin');
        })
        .catch(error => {
          if (error.response && error.response.data && error.response.data.error) {
            alert('Error: ' + error.response.data.error);
          } else {
            alert('An unexpected error occurred. Please try again.');
          }
          console.error('Sign up error:', error);
        });
    }
  }
};
</script>