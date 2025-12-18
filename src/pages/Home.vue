<template>
  <div class="home">
    <div class="hero">
      <h1>Discover the Dark Cinema You’ll Remember.</h1>
      <p>Explore horror films, write reviews, and dive into the world after dark.</p>
      <router-link to="/films" class="btn">Browse Films</router-link>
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
  min-height: calc(100vh - 60px);
  width: 100%;
  padding: 2rem;

  /* FULLSCREEN BACKGROUND IMAGE */
  background-image: url('../assets/hero.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.hero {
  max-width: 600px;
}

.hero h1 {
  font-size: 10rem;
  max-width: 100%;
  font-weight: 300;
  margin-bottom: 1rem;
  color: #fff;
  text-transform: uppercase;
  letter-spacing: 1px;
  text-align: left;
  padding-top: 3rem;
}

.hero p {
  font-size: 1rem;
  margin-bottom: 2rem;
  color: #ccc;
  text-align: left;
}

.btn {
  display: inline-block;
  padding: 0.8rem 1.5rem;
  background-color: #13533EFF;
  opacity: 70%;
  color: #fff;
  text-decoration: none;
  font-weight: bold;
  border-radius: 4px;
  transition: transform 0.2s ease, background-color 0.2s ease;
  text-align: center;
}

.btn:hover {
  background-color: #13533EFF;
  transform: scale(1.05);
}

/* Tablet & desktop scaling */
@media(min-width: 600px) {
  .hero h1 { font-size: 2.5rem; }
  .hero p { font-size: 1.2rem; }
}

body, h1, h2, h3, h4, h5, h6, p, a, li, span, div {
  font-family: Helvetica, Arial, sans-serif !important;
}

</style>


