<template>
  <nav class="nav">
    <div class="container nav-inner">
      <div class="logo" @click="$router.push('/')">MyCinema</div>
      <div class="links">
        <router-link to="/browse">Browse</router-link>
        <router-link to="/reviews">Reviews</router-link>
        <router-link to="/search">Search</router-link>
      </div>
      <div class="profile" @click="$router.push('/profile')">
        <img src="/src/assets/placeholder-poster.jpg" alt="avatar"/>
      </div>
    </div>
  </nav>
</template>


<script>
export default { name: 'Navbar' }
</script>


<style scoped>
.nav { border-bottom: 1px solid rgba(255,255,255,0.03); padding: 18px 0; }
.nav-inner { display:flex; align-items:center; justify-content:space-between; }
.logo { font-weight:700; letter-spacing:2px; font-size:18px; }
.links a { margin: 0 12px; text-decoration:none; }
.profile img { width:36px; height:36px; border-radius:50%; }
</style>