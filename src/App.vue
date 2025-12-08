<template>
  <div id="app">
    <nav>
      <router-link to="/">Home</router-link>
      <router-link to="/films">Films</router-link>
      <router-link to="/about">About</router-link>
      <router-link to="/profile">Profile</router-link>
    </nav>
    <router-view />
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
#app {
  min-height: 100vh;
  background-color: #0c0c0c;
  color: #fff;
  font-family: system-ui, sans-serif;
}

nav {
  display: flex;
  justify-content: space-around;
  padding: 1rem;
  background-color: #111;
  font-weight: bold;
}

nav a {
  color: #fff;
  text-decoration: none;
}

nav a.router-link-active {
  color: #e50914; /* NEON/A24 highlight color */
}
</style>
