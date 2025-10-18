<template>
  <TheNavbar />
  <router-view/>
  <TheFooter />
</template>

<script>
import TheNavbar from './components/TheNavbar.vue';
import TheFooter from './components/TheFooter.vue'; // <-- Add this

export default {
  name: 'App',
  components: {
    TheNavbar,
    TheFooter, // <-- Add this
  },
};
</script>
<style>
body {
  font-family: 'Segoe UI', sans-serif;
  margin: 0;
  padding: 0;
  line-height: 1.6;
  color: #333;
  background: #fffdf9;
}

nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: #fff;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;            /* Stick it to the top */
  left: 0;
  width: 98%;       /* Span across the page */
  z-index: 1000;     /* Keep it on top of other content */
}

.logo {
  height: 50px;
}

nav ul {
  list-style: none;
  display: flex;
  gap: 1.5rem;
}

nav ul li a {
  text-decoration: none;
  color: #d62828;
  font-weight: bold;
  transition: color 0.3s ease;
}

nav ul li a:hover {
  color: #a31d1d;
  text-decoration: underline;
}

.hero {
  background: url('~@/assets/images/cafe-bg.jpeg') no-repeat center center/cover;
  color: white;
  height: 70vh; /* same height as your inline style */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 1rem;
}


.hero h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  letter-spacing: 1.2px;
   
}

.hero p {
  font-size: 1.25rem;
  max-width: 600px;
  margin: 0 auto 1.5rem;
}

.hero .cta-btn {
  display: inline-block;
  background: #d62828;
  color: white;
  padding: 0.8rem 2rem;
  border-radius: 25px;
  font-weight: 700;
  font-size: 1.1rem;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(214, 40, 40, 0.5);
  transition: background 0.3s ease;
}

.hero .cta-btn:hover {
  background-color: #a31d1d;
  box-shadow: 0 6px 15px rgba(163, 29, 29, 0.7);
}

.mission-section {
  padding: 4rem 2rem;
  max-width: 900px;
  margin: 0 auto 6rem;
  text-align: center;
  background: #fffdf9;
}

.mission-section h2 {
  color: #d62828;
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.mission-text,
.serve-text {
  font-size: 1.2rem;
  color: #555;
  max-width: 700px;
  margin: 0 auto 2rem;
  line-height: 1.6;
}

.gallery {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  flex-wrap: nowrap;
  margin-top: 1rem;
}

.gallery img {
  width: 300px;
  height: 200px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;
  cursor: pointer;
}

.gallery img:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 20px rgba(214, 40, 40, 0.3);
}

.btn-more {
  display: inline-block;
  margin-top: 2rem;
  background-color: #d62828;
  color: white;
  padding: 0.8rem 2rem;
  border-radius: 25px;
  font-weight: 700;
  font-size: 1.1rem;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(214, 40, 40, 0.5);
  transition: background 0.3s ease;
}

.btn-more:hover {
  background-color: #a31d1d;
  box-shadow: 0 6px 15px rgba(163, 29, 29, 0.7);
}

footer {
  text-align: center;
  padding: 2rem;
  background: #f8f8f8;
  font-size: 0.9rem;
  color: #666;
}

/* Menu Page Styles */

.menu-items {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
  max-width: 1000px;
  margin: 2rem auto;
}

.item {
  background: #f4eceb; /* slightly darker than white */
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  padding: 1rem;
  max-width: 300px;
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
  cursor: pointer;
}

.item:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.25);
  background: #e8e0de; /* slightly darker on hover */
}

.item img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 1rem;
}

.item h3 {
  color: #b22222; /* deeper red */
  margin-bottom: 0.5rem;
}

.item p {
  font-size: 1rem;
  color: #333; /* darker gray */
  line-height: 1.4;
}

/* Contact Page Additional Styles */

.container h2 {
  color: #d62828;
  font-size: 2rem;
  text-align: center;
  margin-bottom: 1rem;
}

.container p {
  font-size: 1.15rem;
  color: #444;
  margin: 0.6rem 0;
  text-align: center;
  line-height: 1.5;
}

.socials {
  text-align: center;
  margin-top: 1rem;
  font-size: 1.1rem;
}

.socials a {
  color: #d62828;
  text-decoration: none;
  font-weight: 700;
  margin: 0 0.7rem;
  transition: color 0.3s ease;
}

.socials a:hover {
  color: #a31d1d;
  text-decoration: underline;
}

.map-container {
  margin-top: 2rem;
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

.map-container iframe {
  border: 0;
  border-radius: 12px;
  width: 100%;
  height: 300px;
}

/* Additional styles for new home page sections */

section {
  max-width: 900px;
  margin: 3rem auto;
  padding: 0 1rem;
  text-align: center;
}

section h2 {
  color: #d62828;
  font-size: 2rem;
  margin-bottom: 1rem;
}

section p, section ul, blockquote {
  font-size: 1.1rem;
  color: #444;
  max-width: 700px;
  margin: 0 auto 1.5rem;
  line-height: 1.5;
}

blockquote {
  font-style: italic;
  padding-left: 1rem;
  margin: 1.5rem auto;
  max-width: 700px;
  color: #666;
}

.events ul {
  list-style: none;
  padding: 0;
  max-width: 400px;
  margin: 0 auto 2rem;
  text-align: left;
}

.events ul li {
  padding: 0.5rem 0;
  border-bottom: 1px solid #ddd;
  font-weight: 600;
  color: #555;
}

/* NEW INFO BOX STYLE */

/* About Page – Enhanced Info Section */
.info-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1000px;
  margin: 3rem auto;
  padding: 0 1rem;
}

/* Info Boxes – Eye-catching Hover */
.info-box {
  background-color: #fff8f8;
  border-left: 6px solid #d62828;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 6px 15px rgba(214,40,40,0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
}

.info-box:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(214,40,40,0.2);
  background-color: #fff0f0;
}

/* Info Box Headings */
.info-box h3 {
  color: #b22222;
  font-size: 1.35rem;
  margin-bottom: 0.6rem;
  font-weight: 600;
  text-shadow: 1px 1px 1px rgba(0,0,0,0.05);
}

/* Contact Form Styles */
.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 600px;
  margin: 0 auto;
  background-color: #fff8f8;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

.contact-form label {
  display: flex;
  flex-direction: column;
  font-weight: 600;
  color: #d62828;
  font-size: 1.1rem;
}

.contact-form input,
.contact-form textarea {
  margin-top: 0.5rem;
  padding: 0.8rem 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 1rem;
  resize: vertical;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.contact-form input:focus,
.contact-form textarea:focus {
  outline: none;
  border-color: #d62828;
  box-shadow: 0 0 5px rgba(214, 40, 40, 0.3);
}

.contact-form button.btn {
  background-color: #d62828;
  color: #fff;
  font-weight: 700;
  padding: 0.8rem 2rem;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  font-size: 1.1rem;
  transition: background 0.3s ease, box-shadow 0.3s ease;
}

.contact-form button.btn:hover {
  background-color: #a31d1d;
  box-shadow: 0 6px 15px rgba(163, 29, 29, 0.5);
}

.feature-highlight {
  max-width: 900px;
  margin: 3rem auto;
  padding: 2.5rem 2rem;
  background-color: #fff8f8;
  border-radius: 20px;
  box-shadow: 0 8px 25px rgba(0,0,0,0.12);
  text-align: center;
  border-left: 8px solid #d62828;
}

.feature-highlight h2 {
  color: #d62828;
  font-size: 2.3rem;
  margin-bottom: 1.2rem;
  letter-spacing: 1px;
  text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
}

.feature-highlight .intro {
  font-size: 1.2rem;
  color: #555;
  margin-bottom: 2.5rem;
  line-height: 1.6;
}

.feature-content {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-start;
}

.feature-image img {
  width: 380px;
  height: auto;
  border-radius: 15px;
  box-shadow: 0 6px 20px rgba(214,40,40,0.25);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.feature-image img:hover {
  transform: scale(1.05);
  box-shadow: 0 10px 25px rgba(214,40,40,0.35);
}

.feature-info {
  max-width: 420px;
  text-align: left;
}

.info-box {
  background-color: #fff0f0;
  border-left: 5px solid #d62828;
  border-radius: 12px;
  padding: 1.3rem 1.5rem;
  margin-bottom: 1.8rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.info-box h3 {
  color: #b22222;
  margin-bottom: 0.8rem;
  font-size: 1.35rem;
  text-shadow: 1px 1px 1px rgba(0,0,0,0.05);
}

.info-box ul {
  list-style-type: disc;
  padding-left: 1.6rem;
  color: #444;
  line-height: 1.6;
}

.info-box li {
  margin-bottom: 0.7rem;
  font-size: 1.05rem;
}

.info-box .highlight {
  color: #d62828;
  font-weight: 700;
}


/* Sorting Dropdown - Centro Café Theme */
#sort {
  padding: 0.8rem 1rem;
  border-radius: 25px;
  border: 2px solid #d62828; /* deep red border */
  font-family: 'Segoe UI', sans-serif;
  font-size: 1rem;
  background-color: #f4eceb; /* soft warm background like menu items */
  color: #b22222; /* deep red text */
  margin-top: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

#sort:hover {
  background-color: #e8e0de; /* slightly darker on hover */
  border-color: #a31d1d; /* darker red border on hover */
  color: #800000; /* even deeper red text */
  box-shadow: 0 4px 12px rgba(214, 40, 40, 0.4);
}

#sort:focus {
  outline: none;
  border-color: #a31d1d;
  box-shadow: 0 0 8px rgba(214, 40, 40, 0.3);
}

/* Responsive for mobile */
@media (max-width: 768px) {
  #sort {
    width: 90%;
    margin: 1rem auto 2rem;
    display: block;
  }
}


/* About Page – Enhanced Info Section */
.info-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1000px;
  margin: 3rem auto;
  padding: 0 1rem;
}

/* Info Boxes – Eye-catching Hover */
.info-box {
  background-color: #fff8f8;
  border-left: 6px solid #d62828;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 6px 15px rgba(214,40,40,0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
}

.info-box:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(214,40,40,0.2);
  background-color: #fff0f0;
}

/* Info Box Headings */
.info-box h3 {
  color: #b22222;
  font-size: 1.35rem;
  margin-bottom: 0.6rem;
  font-weight: 600;
  text-shadow: 1px 1px 1px rgba(0,0,0,0.05);
}


/* Best Sellers Section */
.best-sellers {
  max-width: 1000px;
  margin: 4rem auto;
  padding: 0 1rem;
  text-align: center;
}

.best-sellers h2 {
  color: #d62828;
  font-size: 2.2rem;
  margin-bottom: 2rem;
  letter-spacing: 1px;
}

/* Cards Container */
.cards-container {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
}

/* Individual Card */
.card {
  background-color: #fff8f8;
  border-radius: 20px; /* curved corners */
  box-shadow: 0 6px 18px rgba(214, 40, 40, 0.15);
  padding: 1.5rem;
  max-width: 300px;
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
  cursor: pointer;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(214, 40, 40, 0.25);
  background-color: #fff0f0;
}

.card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 15px; /* curve the image corners */
  margin-bottom: 1rem;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card img:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 20px rgba(214, 40, 40, 0.2);
}

.card h3 {
  color: #b22222;
  margin-bottom: 0.6rem;
  font-size: 1.3rem;
}

.card p {
  font-size: 1rem;
  color: #555;
  line-height: 1.5;
}

/* Visit & Community Section */
.visit-order {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
  max-width: 1000px;
  margin: 4rem auto;
  padding: 0 1rem;
}

.visit-card,
.community-card {
  background-color: #fff8f8;
  border-radius: 20px; /* curved corners */
  padding: 2rem 1.5rem;
  max-width: 450px;
  box-shadow: 0 6px 18px rgba(214, 40, 40, 0.15);
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.visit-card:hover,
.community-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(214, 40, 40, 0.25);
}

.visit-card h2,
.community-card h2 {
  color: #d62828;
  font-size: 2rem;
  margin-bottom: 1rem;
}

.visit-card p,
.community-card p {
  font-size: 1.1rem;
  color: #555;
  margin-bottom: 1rem;
  line-height: 1.5;
}

.instagram-handle {
  font-weight: 700;
  color: #b22222;
  margin-bottom: 1rem;
}

.btn-order {
  display: inline-block;
  background-color: #d62828;
  color: #fff;
  padding: 0.8rem 2rem;
  border-radius: 25px;
  font-weight: 700;
  font-size: 1.1rem;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(214, 40, 40, 0.5);
  transition: background 0.3s ease, box-shadow 0.3s ease;
}

.btn-order:hover {
  background-color: #a31d1d;
  box-shadow: 0 6px 15px rgba(163, 29, 29, 0.5);
}

/* Responsive */
@media (max-width: 768px) {
  .visit-order {
    flex-direction: column;
    align-items: center;
  }
}
/* Search Box Styling */
#search {
  padding: 0.8rem 1rem;
  border-radius: 25px;
  border: 2px solid #d62828; /* deep red border */
  font-family: 'Segoe UI', sans-serif;
  font-size: 1rem;
  background-color: #f4eceb; /* soft warm background like menu items */
  color: #b22222; /* deep red text */
  margin-top: 1.5rem;
  cursor: text;
  transition: all 0.3s ease;
  text-align: center;
}

#search::placeholder {
  color: #a31d1d; /* placeholder text color */
  opacity: 0.7;
}

#search:hover {
  background-color: #e8e0de; /* slightly darker on hover */
  border-color: #a31d1d; /* darker red border */
  color: #800000; /* deeper red text */
  box-shadow: 0 4px 12px rgba(214, 40, 40, 0.4);
}

#search:focus {
  outline: none;
  border-color: #a31d1d;
  box-shadow: 0 0 8px rgba(214, 40, 40, 0.3);
}

/* Clickable Star Rating Styling */
.rate-product {
  display: flex;
  justify-content: center;
  gap: 0.2rem;
  margin-bottom: 0.5rem;
}

.rate-product span {
  cursor: pointer;
  font-size: 1.2rem;
  color: #f5a623; /* golden color */
  transition: transform 0.2s ease, color 0.2s ease;
}

.rate-product span:hover,
.rate-product span:hover ~ span {
  transform: scale(1.2);
}

.rate-product span.selected {
  color: #d62828; /* deep red for selected star */
}

.header-controls {
  margin-top: 1rem;
  display: flex;
  gap: 1rem;
  justify-content: center;  /* center horizontally */
  align-items: center;
  flex-wrap: wrap;
}
.back-btn {
    display: inline-block;
    margin-top: 2rem;
    background-color: #d62828; /* Red background */
    color: white;
    padding: 0.8rem 2.5rem; /* Padding for size */
    border-radius: 8px; /* Slightly rounded corners */
    font-weight: bold;
    text-decoration: none;
    text-align: center;
    border: none;
    cursor: pointer;
    transition: background-color 0.3s ease;
}

.back-btn:hover {
    background-color: #a31d1d; /* Darker red on hover */
}

/* === Authentication Styles === */

/* Nav Auth Buttons */
.nav-auth {
  display: flex;
  gap: 0.5rem;
  align-items: center;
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

.auth-btn:hover {
  border-color: #d62828;
}

.auth-btn.signup:hover {
  background-color: #a31d1d;
  color: #fff;
}

/* Auth Form Page */
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4rem 1rem;
  background: #fffdf9;
}

.auth-form {
  max-width: 450px;
  width: 100%;
  padding: 2.5rem;
  background-color: #fff;
  border-radius: 15px;
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
  text-align: center;
}

.auth-form h2 {
  color: #d62828;
  margin-bottom: 0.5rem;
}

.auth-form p {
  color: #555;
  margin-bottom: 2rem;
}

.auth-form form label {
  display: block;
  text-align: left;
  font-weight: 600;
  color: #333;
  margin-bottom: 1rem;
}

.auth-form form input {
  width: 100%;
  padding: 0.8rem;
  margin-top: 0.3rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  box-sizing: border-box; /* Important for padding */
}

.auth-form form input:focus {
  outline: none;
  border-color: #d62828;
  box-shadow: 0 0 5px rgba(214, 40, 40, 0.3);
}

.auth-form form .btn {
  width: 100%;
  padding: 0.8rem;
  background: #d62828;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  margin-top: 1rem;
  transition: background 0.3s ease;
}

.auth-form form .btn:hover {
  background: #a31d1d;
}

.auth-switch {
  margin-top: 1.5rem;
  font-size: 0.9rem;
}

.auth-switch a {
  color: #d62828;
  font-weight: bold;
  text-decoration: none;
}

.auth-switch a:hover {
  text-decoration: underline;
}



/* === Styles from styles2.css for Feature Page === */

.infographic-gallery {
  padding: 3rem 1rem;
  background: #fff8f3; /* Soft café theme */
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}

.gallery-card {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0,0,0,0.15);
  cursor: pointer;
  transition: transform 0.3s ease;
  min-height: 280px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f6efe9;
}

.gallery-card:hover {
  transform: translateY(-6px);
}

.gallery-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  border-radius: 12px;
  transition: transform 0.4s ease;
}

.gallery-card:hover img {
  transform: scale(1.1);
}

.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.55);
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  opacity: 0;
  transition: opacity 0.4s ease;
  padding: 1rem;
  text-align: center;
}

.gallery-card:hover .overlay {
  opacity: 1;
}

.overlay h3 {
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
}

.overlay p {
  font-size: 0.95rem;
}

/* Fallback for missing images */
.gallery-card.no-image img {
  display: none;
}

.gallery-card.no-image .overlay {
  opacity: 1;
  background: linear-gradient(to bottom, rgba(255,248,244,0.95), rgba(255,248,244,0.95));
  color: #6b4226;
}

/* === Horizontal Scrolling Gallery for Feature Page === */

.scrolling-gallery {
  justify-content: flex-start; /* Align items to the start, not center */
  overflow-x: auto;           /* This is the key part that allows horizontal scrolling */
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch; /* Smooth scrolling on mobile */
  padding-bottom: 1rem;       /* Add space for the scrollbar */
}

/* Style the scrollbar to match your theme */
.scrolling-gallery::-webkit-scrollbar {
  height: 8px;
}

.scrolling-gallery::-webkit-scrollbar-thumb {
  background-color: #d62828; /* Red scrollbar handle */
  border-radius: 4px;
}

.scrolling-gallery::-webkit-scrollbar-track {
  background: #f0f0f0; /* Light gray track */
}

/* === New Menu Page Styles === */

.menu-container {
    max-width: 1200px;
    margin: 3rem auto;
    padding: 0 1rem;
}

.menu-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
}

.menu-card {
    background: #fff;
    border: 1px solid #eee;
    border-radius: 10px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.menu-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.1);
}

.menu-card-img {
    width: 100%;
    height: 200px;
    object-fit: cover;
}

.menu-card-body {
    padding: 1.5rem;
    text-align: center;
    display: flex;
    flex-direction: column;
    flex-grow: 1; /* Allows footer elements to stick to the bottom */
}

.menu-card-body h3 {
    margin-top: 0;
    margin-bottom: 0.5rem;
    font-size: 1.3rem;
    color: #333;
}

.menu-card-body p {
    font-size: 0.95rem;
    color: #666;
    flex-grow: 1; /* Pushes content below it down */
    margin-bottom: 1rem;
}

.price {
    font-size: 1.2rem;
    font-weight: bold;
    color: #333;
    margin-bottom: 0.5rem;
}

.stars {
    color: #f39c12; /* Gold color for stars */
    margin-bottom: 1rem;
}

.btn-order {
    background-color: #333;
    color: #fff;
    border: none;
    padding: 0.7rem 1.5rem;
    border-radius: 5px;
    cursor: pointer;
    font-weight: bold;
    text-transform: uppercase;
    text-decoration: none;
    transition: background-color 0.3s ease;
}

.btn-order:hover {
    background-color: #d62828;
}
/* --- ADD THESE NEW STYLES AT THE END --- */

/* Cart Page Styles */
.content-wrapper {
    max-width: 900px;
    margin: 3rem auto;
    padding: 0 1.5rem;
}
.content-wrapper h2 {
    text-align: center;
    color: #d62828;
    margin-bottom: 2rem;
}
.cart-empty {
    text-align: center;
    padding: 3rem;
    background: #f9f9f9;
    border-radius: 8px;
}
.cart-item {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    margin-bottom: 1.5rem;
    border-bottom: 1px solid #eee;
    padding-bottom: 1.5rem;
}
.cart-item-img {
    width: 100px;
    height: 100px;
    object-fit: cover;
    border-radius: 8px;
}
.cart-item-details { flex-grow: 1; }
.cart-item-details h3 { margin: 0 0 0.5rem 0; }
.cart-item-total { font-weight: bold; font-size: 1.1rem; }
.cart-summary {
    text-align: right;
    margin-top: 2rem;
    padding-top: 1.5rem;
    border-top: 2px solid #333;
}
.btn-checkout {
    background-color: #d62828;
    color: white;
    border: none;
    padding: 0.8rem 2.5rem;
    border-radius: 5px;
    font-size: 1.1rem;
    cursor: pointer;
    transition: background-color 0.3s ease;
}
.btn-checkout:hover {
    background-color: #a31d1d;
}
.btn-back {
    background: #6c757d;
    color: white;
    padding: 0.8rem 1.5rem;
    border-radius: 5px;
    text-decoration: none;
    border: none;
    cursor: pointer;
}
.summary-buttons {
    display: flex;
    justify-content: flex-end;
    gap: 1rem;
    margin-top: 1rem;
}
.checkout-form {
    margin-top: 2rem;
    padding: 1.5rem;
    background: #f9f9f9;
    border-radius: 8px;
}
.checkout-form h3 { margin-top: 0; }
.checkout-form label {
    display: block;
    font-weight: bold;
    margin-top: 1rem;
}
.checkout-form input, .checkout-form select {
    width: 100%;
    padding: 0.7rem;
    margin-top: 0.3rem;
    border: 1px solid #ddd;
    border-radius: 5px;
}
.cart-item-quantity {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}
.cart-item-quantity input {
    width: 60px;
    padding: 0.3rem;
    text-align: center;
}
.summary-modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.6);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 100;
}
.modal-content {
    background: white;
    padding: 2rem;
    border-radius: 8px;
    width: 90%;
    max-width: 450px;
}
.summary-details ul {
    padding-left: 1.5rem;
}
</style>