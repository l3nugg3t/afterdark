<template>
  <div class="film-card" @click="openFilm">
    <div class="poster-wrap">
      <img :src="movie.poster || placeholder" alt="movie poster" />
    </div>
    <div class="meta">
      <h3>{{ movie.title }}</h3>
      <p class="year">{{ movie.year }}</p>
      <RatingStars :value="movie.rating" />
    </div>
  </div>
</template>


<script>
import RatingStars from './RatingStars.vue';
export default {
  name: 'FilmCard',
  props: { movie: { type: Object, required: true } },
  components: { RatingStars },
  data() { return { placeholder: '/src/assets/placeholder-poster.jpg' }; },
  methods: {
    openFilm() { this.$router.push({ name: 'Film', params: { id: this.movie.id } }); }
  }
}
</script>


<style scoped>
.film-card { cursor: pointer; width: 200px; }
.poster-wrap { overflow: hidden; border-radius: 8px; }
.poster-wrap img { width: 100%; height: auto; transition: transform .4s ease; display:block; }
.film-card:hover img { transform: scale(1.06); }
.meta { padding-top: 8px; }
h3 { font-size: 16px; margin:0 0 4px 0; }
.year { color: #BDBDBD; font-size: 13px; }
</style>