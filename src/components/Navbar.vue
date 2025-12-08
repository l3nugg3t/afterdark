<template>
  <nav class="navbar">
    <div class="nav-inner">
      <router-link to="/" class="nav-link">Home</router-link>
      <router-link to="/films" class="nav-link">Films</router-link>
      <router-link to="/about" class="nav-link">About</router-link>
      <router-link to="/profile" class="nav-link">Profile</router-link>
    </div>
  </nav>
</template>

<script>
export default {
  name: "Navbar"
}
</script>

<style scoped>
/* Navbar sits ABOVE the hero image with 0 background */
.navbar {
  position: absolute;     /* overlays hero */
  top: 0;
  left: 0;
  width: 100%;
  z-index: 200;           /* above everything */

  background: transparent;  /* no box */
  padding: 1rem 2rem;

  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  text-transform: uppercase;
  font-weight: 300;       /* thin A24 look */
}

/* Layout: everything pushed left */
.nav-inner {
  display: flex;
  gap: 2rem;
  align-items: center;
}

/* Nav links */
.nav-link {
  color: white;
  text-decoration: none;
  letter-spacing: 1px;
  font-size: 0.95rem;
  position: relative;
  transition: color 0.3s ease;
}

/* Neon underline effect */
/* Neon underline effect */
/* Text hover color */
.nav-link:hover {
  color: #13533EFF; /* matches the underline */
}

/* Neon underline effect */
.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0%;
  height: 2px;
  background-color: #13533EFF;
  box-shadow: 0 0 10px #13533EFF;
  transition: width 0.3s ease;
}

.nav-link:hover::after {
  width: 100%;
}

.router-link-active {
  color: #13533EFF;
  font-weight: 400;
}

/* Mobile */
@media (max-width: 600px) {
  .nav-inner {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
}
</style>
