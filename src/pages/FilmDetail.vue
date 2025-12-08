<template>
  <div class="film-detail">
    <router-link to="/films" class="back-btn">← Back to Films</router-link>
    <div class="film-content">
      <img :src="film.image" :alt="film.title" />
      <div class="film-text">
        <h1>{{ film.title }}</h1>
        <p>{{ film.description }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "FilmDetail",
  props: ['id'],
  data() {
    return {
      films: [
        { id: 1, title: "Film One", image: "/public/placeholder1.jpg", description: "Description for Film One." },
        { id: 2, title: "Film Two", image: "/public/placeholder2.jpg", description: "Description for Film Two." },
        { id: 3, title: "Film Three", image: "/public/placeholder3.jpg", description: "Description for Film Three." }
      ]
    }
  },
  computed: {
    film() {
      // Convert id to number to match film.id
      return this.films.find(f => f.id === Number(this.id)) || this.films[0];
    }
  }
}
</script>

<style scoped>
.film-detail {
  padding: 2rem;
  background-color: transparent;
  color: #fff;
}

.back-btn {
  display: inline-block;
  margin-bottom: 1rem;
  color: #e50914;
  text-decoration: none;
  font-weight: bold;
}

.back-btn:hover {
  color: #13533EFF;
}

.film-content {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.film-content img {
  width: 100%;
  border-radius: 6px;
  box-shadow: 0 0 15px #13533EFF;
}

.film-text h1 {
  font-size: 1.5rem;
  text-transform: uppercase;
  font-weight: 300;
  letter-spacing: 1px;
  margin-bottom: 1rem;
}

.film-text p {
  font-size: 1rem;
  color: #ccc;
}

/* Tablet & desktop */
@media(min-width: 600px) {
  .film-content {
    flex-direction: row;
    gap: 2rem;
  }
  .film-content img {
    width: 50%;
  }
  .film-text h1 { font-size: 2rem; }
}
</style>
