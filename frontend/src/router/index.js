import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import AboutView from '../views/AboutView.vue';
import MenuView from '../views/MenuView.vue';
import FeatureView from '../views/FeatureView.vue';
import ContactView from '../views/ContactView.vue';
import CartView from '../views/CartView.vue';
import SignInView from '../views/SignInView.vue';
import SignUpView from '../views/SignUpView.vue';
import ProfileView from '../views/ProfileView.vue'; // <-- Import the profile view

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/about', name: 'about', component: AboutView },
  { path: '/menu', name: 'menu', component: MenuView },
  { path: '/feature', name: 'feature', component: FeatureView },
  { path: '/contact', name: 'contact', component: ContactView },
  { path: '/cart', name: 'cart', component: CartView },
  { path: '/signin', name: 'signin', component: SignInView },
  { path: '/signup', name: 'signup', component: SignUpView },
  { path: '/profile', name: 'profile', component: ProfileView }, // <-- Add this route
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;