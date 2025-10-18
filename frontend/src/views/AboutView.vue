<template>
  <div>
    <header class="hero" :style="heroStyle">
      <div class="hero-text">
        <h1>Start your day with a coffee</h1>
        <p>Centro Café: Where comfort meets flavor. Enjoy your favorite drinks and meals every day.</p>
        <router-link to="/menu" class="cta-btn">Order Now</router-link>
      </div>
    </header>

    <main>
      <section class="about-story">
        <h2>Our Story</h2>
        <p>
          Centro Café opened in November 2024 with a mission to create a cozy corner for coffee lovers and food enthusiasts. 
          Founded by Karen and Glenn Mercado, we are located in the Sto. Rosario Heritage District, Angeles City, Pampanga. 
          We serve memorable drinks and hearty meals inspired by Kapampangan flavors, all in a warm and welcoming environment. 
          More than just a café, Centro Café is a community hub where friends, students, and families gather. 
          Here, coffee, comfort, and community come together in the heart of Angeles City.
        </p>
      </section>

      <section class="best-sellers">
        <h2>Our Best Sellers</h2>
        <div class="cards-container">
          <div class="card">
            <img src="@/assets/images/beeftapa.jpg" alt="Beef Tapa" />
            <h3>Beef Tapa</h3>
            <p>Tender, flavorful beef tapa served with rice — a Filipino favorite!</p>
          </div>
          <div class="card">
            <img src="@/assets/images/biscoff.jpg" alt="Biscoff Dessert" />
            <h3>Biscoff Dessert</h3>
            <p>Indulgent caramelized cookie treat perfect for dessert lovers.</p>
          </div>
          <div class="card">
            <img src="@/assets/images/dubai-chocolate.jpg" alt="Dubai Chocolate" />
            <h3>Dubai Chocolate</h3>
            <p>Our most-loved signature drink — rich, creamy, and irresistible.</p>
          </div>
        </div>
      </section>

      <section class="visit-order">
        <div class="visit-card">
          <h2>Visit or Order Online</h2>
          <p>📍 Find us at <strong>Bale Herencia, Angeles City, Pampanga</strong> (near Holy Angel University)</p>
          <p>🕙 Open Daily: 10:00 AM – 10:00 PM</p>
          <p>Walk in or order conveniently online via our <router-link to="/menu">Menu Page</router-link>, Facebook Messenger, Instagram, or FoodPanda.</p>
          <router-link to="/menu" class="btn-order">Order Now</router-link>
        </div>
        <div class="community-card">
          <h2>Join Our Community</h2>
          <p>Centro Café isn’t just a café — it’s a community. Follow us on Instagram for updates, promos, events, and mouth-watering visuals of our drinks and dishes.</p>
          <p class="instagram-handle">@centrocoffee.ph</p>
          <a href="https://www.instagram.com/centrocoffee.ph" target="_blank" class="btn-order">Follow on Instagram</a>
        </div>
      </section>
    </main>
  </div>
</template>

<script>
import heroImage from '@/assets/images/cafe-bg.jpeg';

export default {
  name: 'AboutView',
  computed: {
    heroStyle() {
      return {
        backgroundImage: `url(${heroImage})`
      };
    }
  }
};
</script>