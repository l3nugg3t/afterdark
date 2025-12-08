<template>
  <div class="films-page">
    <h1>A24 Films</h1>
    <div class="films-grid">
      <div class="film-card" v-for="film in films" :key="film.id">
        <img :src="film.poster" :alt="film.title" class="poster"/>
        <h2>{{ film.title }}</h2>
        <p>{{ film.year }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import midsommar from "../assets/midsommar.jpg";
import hereditary from "../assets/hereditary.jpg";
import lighthouse from "../assets/thelighthouse.jpg";

export default {
  name: "FilmsPage",
  data() {
    return {
      films: [
        { id: 1, title: "Midsommar", year: 2019, poster: midsommar },
        { id: 2, title: "Hereditary", year: 2018, poster: hereditary },
        { id: 3, title: "The Lighthouse", year: 2019, poster: lighthouse }
      ]
    };
  }
};
</script>


<style scoped>
.films-page {
  padding: 7rem;
  font-family: "Big Sans", sans-serif;
  align-content: flex-start;
  background-color: #0c0c0c; /* matches navbar-dark */
  min-height: 100vh;
  color: #fff;
}

.films-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.film-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.poster {
  width: 100%;
  height: auto;
  border-radius: 5px;
  margin-bottom: 1rem;
}
</style>

