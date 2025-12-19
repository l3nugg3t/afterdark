<template>
  <div class="about">
    <h1>About This Site</h1>
    <p>
      Welcome to our cinematic playground. Explore films, write reviews, and discover a curated selection of movies inspired by indie and arthouse aesthetics.
    </p>
    <p>
      This site is designed to give movie lovers a clean, immersive, and visually striking experience, blending inspiration from A24 and NEON’s signature style.
    </p>
  </div>
</template>

<script>
export default { name: "About" }
</script>

<style scoped>
/* Fade-in animation for sections */
@keyframes fadeInUp {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
.about {
  padding-top: 96px;
}
.about h1, .about p,
.profile h1, .profile p,
.stat-card {
  animation: fadeInUp 0.8s ease forwards;
  opacity: 0; /* start invisible */
}

/* Staggered animation delay for profile cards */
.stat-card:nth-child(1) { animation-delay: 0.2s; }
.stat-card:nth-child(2) { animation-delay: 0.4s; }
.stat-card:nth-child(3) { animation-delay: 0.6s; }

/* Hover glow for stat cards */
.stat-card:hover {
  box-shadow: 0 0 20px #13533EFF, 0 0 30px #13533EFF inset;
  transform: translateY(-3px);
  transition: all 0.3s ease;
}

</style>
