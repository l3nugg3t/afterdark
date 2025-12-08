<template>
  <div class="profile">
    <h1>User Profile</h1>
    <p>
      Welcome back, <span class="username">Movie Lover</span>! Here you can track your reviews, favorite films, and personalized watchlist.
    </p>
    <div class="stats">
      <div class="stat-card">
        <h2>Reviews</h2>
        <p>12</p>
      </div>
      <div class="stat-card">
        <h2>Favorites</h2>
        <p>8</p>
      </div>
      <div class="stat-card">
        <h2>Watchlist</h2>
        <p>5</p>
      </div>
    </div>
  </div>
</template>

<script>
export default { name: "Profile" }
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
