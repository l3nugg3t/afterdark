<template>
  <div class="films">
    <h1>Films</h1>
    <div class="film-grid">
      <router-link
          v-for="film in films"
          :key="film.id"
          :to="`/films/${film.id}`"
          class="film-card"
      >
        <img :src="film.image" :alt="film.title" />
        <h2>{{ film.title }}</h2>
      </router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: "Films",
  data() {
    return {
      films: [
        { id: 1, title: "Film One", image: "/public/placeholder1.jpg", description: "Description for Film One." },
        { id: 2, title: "Film Two", image: "/public/placeholder2.jpg", description: "Description for Film Two." },
        { id: 3, title: "Film Three", image: "/public/placeholder3.jpg", description: "Description for Film Three." }
      ]
    }
  }
}
</script>

<style scoped>
.films {
  padding: 1rem;
  width: 100%;
  background-color: transparent;
}

.films h1 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #fff;
  text-align: left;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.film-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

.film-card {
  display: block;
  background-color: #111;
  border-radius: 6px;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.3s ease;
  text-decoration: none;
  color: #fff;
}

.film-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0 15px #13533EFF, 0 0 25px #13533EFF inset;
}

.film-card img {
  width: 100%;
  display: block;
}

.film-card h2 {
  padding: 0.5rem;
  font-size: 1rem;
  text-align: left;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 1px;
}

@media(min-width: 600px) {
  .film-grid { grid-template-columns: repeat(2, 1fr); }
  .film-card h2 { font-size: 1.2rem; }
}

@media(min-width: 900px) {
  .film-grid { grid-template-columns: repeat(3, 1fr); }
}
</style>

