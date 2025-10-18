<template>
  <div>
    <header class="hero">
      <div class="hero-content">
        <h1>Contact Centro Café</h1>
        <p>Get in touch with us for inquiries, orders, or feedback!</p>
      </div>
    </header>

    <main>
      <section>
        <div class="container">
          <h2>Contact Us</h2>
          <form class="contact-form" @submit.prevent="handleSubmit">
            <label>Your Name
              <input type="text" name="name" placeholder="Enter your name" required>
            </label>
            <label>Contact Number
              <input type="tel" name="phone" placeholder="0917-123-4567">
            </label>
            <label>Email Address
              <input type="email" name="email" placeholder="hello@centrocafe.ph" required>
            </label>
            <label>Message
              <textarea name="message" placeholder="Your message" required></textarea>
            </label>
            <button type="submit" class="btn">Send Message</button>
          </form>
        </div>
      </section>

      <section>
        <div class="container">
          <h2>Visit Us</h2>
          <p>📍 Sto. Rosario Heritage District, Angeles City, Pampanga</p>
          <div class="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3851.353245781148!2d120.5878571758113!3d15.137812962776326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396f24345c6ce6b%3A0x33109a15c329433e!2sHoly%20Angel%20University!5e0!3m2!1sen!2sph!4v1728842681120!5m2!1sen!2sph"
              width="100%"
              height="300"
              style="border:0;"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade">
            </iframe>
          </div>
        </div>
      </section>
    </main>

    <div v-if="showModal" id="thankyou-modal">
      <div class="modal-content">
        <h2>Thank You!</h2>
        <p>Your message has been sent successfully. We’ll get back to you soon.</p>
        <button @click="closeModal">Close</button>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'ContactView',
  data() {
    return {
      showModal: false,
    };
  },
  methods: {
    async handleSubmit(event) {
      const formData = new FormData(event.target);
      const data = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        message: formData.get('message'),
      };
      
      try {
        await axios.post('/api/inquiries', data);
        this.showModal = true;
        event.target.reset();
      } catch (error) {
        console.error('Inquiry submission error:', error);
        alert('Failed to send message. Please try again.');
      }
    },
    closeModal() {
      this.showModal = false;
    },
  },
};
</script>

<style scoped>
#thankyou-modal {
  display: flex;
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(0,0,0,0.5);
  justify-content: center;
  align-items: center;
  z-index: 999;
}
#thankyou-modal .modal-content {
  background: #fff;
  padding: 2rem;
  border-radius: 12px;
  max-width: 400px;
  text-align: center;
}
#thankyou-modal button {
  margin-top: 1.5rem;
  padding: 0.6rem 1.2rem;
  border: none;
  border-radius: 6px;
  background: #d62828;
  color: #fff;
  cursor: pointer;
}
</style>