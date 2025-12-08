<script>
import logo from './assets/test.png';

export default {
  name: 'App',
  data() {
    return {
      logo
    }
  }
}
</script>

<template>
  <div id="app">
    <nav class="navbar">
      <div class="nav-left">
        <router-link to="/" class="nav-link">Home</router-link>
        <router-link to="/films" class="nav-link">Films</router-link>
        <router-link to="/about" class="nav-link">About</router-link>
        <router-link to="/profile" class="nav-link">Profile</router-link>
      </div>

      <div class="nav-right">
        <img src="./assets/test.png" class="logo"/>
      </div>
    </nav>

    <router-view />
  </div>
</template>

<style>
/* Global reset */
html, body, #app {
  margin: 0;
  padding: 0;
  height: 100%;
  background-color: transparent;
  color: #fff;
  font-family: Helvetica, Arial, sans-serif;
}

/* App container */
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* Navbar */
.navbar {
  position: absolute;   /* overlays hero image */
  top: 0;
  left: 0;
  width: 100%;
  z-index: 200;

  display: flex;
  justify-content: space-between; /* links left, logo right */
  align-items: center;
  padding: 1rem 2rem;

  background: transparent;  /* fully see-through */
  font-weight: 300;
  text-transform: uppercase;
  font-family: Helvetica, Arial, sans-serif;
}

/* Left side links */
.nav-left {
  display: flex;
  gap: 2rem;
}

/* Right side logo */
.nav-right .logo {
  height: 42px;   /* logo size */
  width: auto;
  cursor: pointer;

  /* Add space from the right edge */
  margin-right: 3.8rem; /* adjust as needed */
  padding-top: 1rem;
}


/* Nav links */
.nav-link {
  position: relative;
  color: #fff;
  text-decoration: none;
  font-size: 1rem;
  letter-spacing: 1px;
  transition: color 0.3s ease;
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

.nav-link:hover {
  color: #13533EFF;
}

.nav-link:hover::after {
  width: 100%;
}

.router-link-active {
  color: #13533EFF;
}

/* Mobile */
@media (max-width: 600px) {
  .navbar {
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
  }

  .nav-left {
    flex-direction: column;
    gap: 0.5rem;
  }

  .nav-right .logo {
    align-self: flex-end;
  }
}

</style>
