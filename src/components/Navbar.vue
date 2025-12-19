<template>
  <nav class="navbar">
    <div class="nav-inner">
      <div class="nav-links">
        <router-link to="/" class="nav-link">Home</router-link>
        <router-link to="/films" class="nav-link">Films</router-link>
        <router-link to="/about" class="nav-link">About</router-link>
        <router-link to="/profile" class="nav-link">Profile</router-link>
      </div>

      <img src="../assets/test.png" alt="Afterdark Logo" class="nav-logo" />
    </div>
  </nav>
</template>

<script>
export default { name: "Navbar" };
</script>

<style scoped>
/* NAVBAR CONTAINER */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 999;

  background: transparent;

  padding: 1rem 1.25rem; /* reduced right padding */
  box-sizing: border-box;
}

/* FLEX ROW */
.nav-inner {
  display: flex;
  align-items: center;
  width: 100%;
}

/* LINKS GROUP */
.nav-links {
  display: flex;
  gap: 2rem;
}

/* LINKS */
.nav-link,
.nav-link:visited {
  color: #fff;
  text-decoration: none;
  letter-spacing: 1px;
  font-size: 0.95rem;
  font-family: Helvetica, Arial, sans-serif;
  text-transform: uppercase;
  font-weight: 300;
  position: relative;
}

/* HOVER COLOR */
.nav-link:hover {
  color: #13533E;
}

/* UNDERLINE */
.nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0%;
  height: 2px;
  background-color: #13533E;
  box-shadow: 0 0 10px #13533E;
  transition: width 0.25s ease;
}

.nav-link:hover::after {
  width: 100%;
}

/* LOGO — THIS IS THE KEY FIX */
.nav-logo {
  margin-left: auto;       /* push right */
  max-width: 120px;        /* HARD STOP so it never clips */
  width: auto;
  height: 36px;
  display: block;
  object-fit: contain;
}

/* MOBILE */
@media (max-width: 600px) {
  .navbar {
    padding: 0.75rem 1rem;
  }

  .nav-links {
    gap: 1rem;
  }

  .nav-link {
    font-size: 0.85rem;
  }

  .nav-logo {
    height: 26px;
    max-width: 96px;
  }
}

</style>
