<template>
  <div>
    <header class="hero">
      <h1>Welcome to Centro Café</h1>
      <p>Your neighborhood café in the heart of Angeles City, bringing together fresh brews, hearty meals, and a warm sense of community.</p>
      <router-link to="/menu" class="cta-btn">See Our Menu</router-link>
    </header>

    <main>
      <section class="highlight-section">
        <h2 style="margin-bottom: 2rem;">Try Our New Featured Products</h2>
        <div class="feature-content" style="align-items: center;">
          <div class="feature-image">
            <img src="@/assets/images/dubai-chocolate.jpg" alt="Dubai Chocolate Drink" style="width: 400px; height: auto; border-radius: 12px;" />
          </div>
          <div class="feature-info" style="text-align: center;">
            <p>Experience the bold flavors of our <span class="highlight">Dubai Chocolate</span>, a luxurious chocolate drink infused with Middle Eastern spices.</p>
            <router-link to="/menu" class="btn-more">Order Now</router-link>
          </div>
        </div>
      </section>

      <section class="info-section">
        <div class="info-box" style="padding: 2rem; font-size: 1.2rem;">
          <h3 style="border-left: none; display: block; margin-bottom: 1rem; font-size: 1.5rem;">Special Deal of the Month</h3>
          <p>Get a free dessert with any coffee purchase every Wednesday! Come and enjoy our cozy café ambiance while treating yourself to a sweet delight.</p>
        </div>
        <div class="info-box" style="padding: 2rem; font-size: 1.2rem;">
          <h3 style="border-left: none; display: block; margin-bottom: 1rem; font-size: 1.5rem;">Join Our Coffee Club</h3>
          <ul style="font-size: 1.15rem; line-height: 1.8;">
            <li>Exclusive discounts on your favorite drinks</li>
            <li>Early access to new menu items and seasonal specials</li>
            <li>Monthly newsletters with tips, recipes, and café news</li>
          </ul>
        </div>
      </section>

      <section class="highlight-section">
        <h2>What Our Customers Say</h2>
        <blockquote>"Best Kapeng Barako in Angeles! Cozy atmosphere and friendly staff."</blockquote>
        <blockquote>"The Crispy Kare-Kare is a must-try! Feels like home."</blockquote>
      </section>

      <section class="highlight-section">
        <h2>Our Cozy Café Moments</h2>
        <div class="gallery">
          <img src="@/assets/images/cafe-bg.jpeg" alt="Cozy corner" />
          <img src="@/assets/images/barako-coffee.jpeg" alt="Kapeng Barako" />
          <img src="@/assets/images/f1.jpeg" alt="Delicious dish" />
        </div>
        <router-link to="/feature" class="btn-more">View More Moments</router-link>
      </section>

      <section class="highlight-section">
        <h2>About Centro Café</h2>
        <p>Nestled in Angeles City’s heritage district, we serve Kapampangan flavors with a warm smile. Come and enjoy our local delights and relaxing ambiance.</p>
        <router-link to="/about" class="btn-more">Read More</router-link>
      </section>
    </main>
  </div>
</template>

<script>
export default {
  name: 'HomeView',
};
</script>