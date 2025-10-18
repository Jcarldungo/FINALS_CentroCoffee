<template>
  <main class="content-wrapper">
    <h2>My Orders</h2>
    <div v-if="orders.length === 0">
      <p>You haven't placed any orders yet.</p>
    </div>
    <div v-else class="order-list">
      <div v-for="order in orders" :key="order._id" class="order-card">
        <h4>Order #{{ order._id.slice(-6).toUpperCase() }}</h4>
        <p>Placed on: {{ new Date(order.createdAt).toLocaleDateString() }}</p>
        <p>Total: ₱{{ order.totalPrice }}</p>
        <p>Status: <span :class="`status ${order.status.toLowerCase()}`">{{ order.status }}</span></p>
      </div>
    </div>
  </main>
</template>

<script>
import { auth } from '@/store/auth.js';
import axios from 'axios';
export default {
  data() {
    return { orders: [] };
  },
  async created() {
    if (auth.user) {
      const response = await axios.get(`/api/my-orders/${auth.user.id}`);
      this.orders = response.data;
    }
  }
};
</script>

<style scoped>
.content-wrapper {
    max-width: 900px;
    margin: 3rem auto;
    padding: 0 1.5rem;
}
h2 {
    text-align: center;
    color: #d62828;
    margin-bottom: 2rem;
}
.order-list {
    display: grid;
    gap: 1.5rem;
}
.order-card {
    background: #fff;
    padding: 1.5rem 2rem;
    border-radius: 8px;
    border-left: 5px solid #d62828;
    box-shadow: 0 4px 15px rgba(0,0,0,0.05);
}
.order-card h4 {
    margin: 0 0 1rem 0;
    color: #333;
}
.order-card p {
    margin: 0.5rem 0;
    color: #666;
}
.status {
    font-weight: bold;
    padding: 0.3rem 0.6rem;
    border-radius: 12px;
    font-size: 0.8rem;
    color: #fff;
    text-transform: uppercase;
}
.status.pending { background-color: #f39c12; }
.status.preparing { background-color: #3498db; }
.status.completed { background-color: #2ecc71; }
.status.cancelled { background-color: #e74c3c; }
</style>