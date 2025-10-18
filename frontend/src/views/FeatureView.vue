<template>
  <div>
    <header class="hero">
      <h1>Centro Café - Featured Moments</h1>
      <p>Peek into the vibe, moments, and everyday magic inside Centro Café.</p>
    </header>

    <main>
      <section>
        <h2>Recent Photos</h2>
        <p class="intro">Here are the captured highlights that define our space, customers, and coffee culture.</p>
        <div class="gallery scrolling-gallery">
          <img src="@/assets/images/barako-coffee.jpeg" alt="Barako Coffee" />
          <img src="@/assets/images/f1.jpeg" alt="Food 1" />
          <img src="@/assets/images/f2.jpeg" alt="Food 2" />
          <img src="@/assets/images/f3.jpeg" alt="Food 3" />
          <img src="@/assets/images/centro1.jpg" alt="centro pic 1" />
          <img src="@/assets/images/1.jpg" alt="1" />
        </div>
      </section>
      
      <section class="infographic-gallery">
        <h2>Our Café Story in Pictures</h2>
        <div class="gallery-grid">
          <div class="gallery-card"><img src="@/assets/images/cafe-bg.jpeg" alt="Cozy Ambience"></div>
          <div class="gallery-card"><img src="@/assets/images/barako-coffee.jpeg" alt="Kapeng Barako"></div>
          <div class="gallery-card"><img src="@/assets/images/f1.jpeg" alt="Filipino Flavors"></div>
          <div class="gallery-card"><img src="@/assets/images/f2.jpeg" alt="Fresh Ingredients"></div>
          <div class="gallery-card"><img src="@/assets/images/f3.jpeg" alt="Signature Recipes"></div>
          <div class="gallery-card"><img src="@/assets/images/centro1.jpg" alt="Specialty Drinks"></div>
        </div>
      </section>

      <section>
        <h2>Recent Videos</h2>
        <p class="intro">Watch our cozy atmosphere and promotions come to life.</p>
        <div class="videos" style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
          <div style="width: 350px;">
            <iframe src="https://www.tiktok.com/embed/v2/7463830159725055239" style="width: 100%; height: 622px; border-radius: 12px;" frameborder="0" allowfullscreen></iframe>
          </div>
          <div style="width: 350px;">
            <iframe src="https://www.tiktok.com/embed/v2/7469024048526265618" style="width: 100%; height: 622px; border-radius: 12px;" frameborder="0" allowfullscreen></iframe>
          </div>
        </div>
      </section>

      <div style="text-align: center; margin: 40px 0;">
        <img src="@/assets/images/INFOGRAPHICS.png" alt="Centro Café Infographic" style="width: 800px; max-width: 100%;" />
      </div>
      
      <div style="text-align: center;">
        <router-link to="/" class="back-btn">Back to Homepage</router-link>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'FeatureView',
};
</script>