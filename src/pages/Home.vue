<template>
  <div class="home">
    <div class="hero">
      <h1 class="hero-title">Discover the Dark Cinema You’ll Remember.</h1>
      <p class="hero-subtitle">Explore horror films, write reviews, and dive into the world after dark.</p>
      <router-link to="/films" class="btn hero-cta">Browse Films</router-link>
    </div>

  </div>
</template>

<script>
export default { name: "Home" }
</script>

<style scoped>
.home {
  position: relative;
  display: flex;
  justify-content: flex-start;
  align-items: center;

  /* full viewport hero */
  min-height: 100vh;
  width: 100%;

  /* spacing that scales */
  padding: clamp(1.25rem, 4vw, 3rem);

  /* background */
  background-image: url("../assets/hero.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

/* keeps text readable on wide screens */
.hero {
  max-width: 60rem;      /* wider container = fewer line breaks */
  padding-top: 4rem;
}

/* Headline tuned for 2 lines */
.hero h1 {
  max-width: 48rem;      /* controls line wrapping */
  font-size: clamp(1.9rem, 4vw, 3.2rem);
  line-height: 1.08;
  font-weight: 300;

  margin: 0 0 1rem 0;
  color: #fff;

  text-transform: uppercase;
  letter-spacing: 0.6px; /* slightly tighter */
  text-align: left;

  text-wrap: balance;
}

/* fluid body text */
.hero p {
  font-size: clamp(1rem, 1.6vw, 1.25rem);
  line-height: 1.5;
  margin: 0 0 2rem 0;
  color: #ccc;
  text-align: left;
}

/* button scales subtly */
.btn {
  display: inline-block;
  padding: 0.85rem 1.5rem;
  background-color: #13533E;
  opacity: 5%;
  color: #fff;
  text-decoration: none;
  font-weight: 700;
  border-radius: 4px;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.btn:hover {
  transform: scale(1.05);
  opacity: 3;
}

/* mobile tweaks */
@media (max-width: 600px) {
  .hero {
    padding-top: 5rem; /* extra room for nav on small screens */
  }
}
/* keep helvetica */
.home,
.home * {
  font-family: Helvetica, Arial, sans-serif !important;
}

/* Subtle load-in animation */
.hero-title,
.hero-subtitle,
.hero-cta {
  opacity: 0;
  transform: translateY(10px);
  animation: heroIn 700ms ease-out forwards;
  will-change: transform, opacity;
}

/* Stagger */
.hero-subtitle {
  animation-delay: 120ms;
}

.hero-cta {
  animation-delay: 240ms;
}

@keyframes heroIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Respect reduced motion */
@media (prefers-reduced-motion: reduce) {
  .hero-title,
  .hero-subtitle,
  .hero-cta {
    animation: none;
    opacity: 1;
    transform: none;
  }
}

</style>


