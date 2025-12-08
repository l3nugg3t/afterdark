<template>
  <div class="poster-grid">
    <FilmCard v-for="m in movies" :key="m.id" :movie="m" />
  </div>
</template>


<script>
import FilmCard from './FilmCard.vue';
export default { props: ['movies'], components: { FilmCard } }
</script>


<style scoped>
.poster-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 18px; }
</style>