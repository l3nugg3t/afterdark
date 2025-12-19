<!-- App.vue -->
<template>
  <Navbar />
  <router-view />
</template>

<script>
import Navbar from "./components/Navbar.vue";

export default {
  components: { Navbar }
};
</script>

<style>
html, body {
  margin: 0;
  padding: 0;
  background-color: #000;
  height: 100%;
}

#app {
  min-height: 100vh;
  background-color: #000;
}

</style>
