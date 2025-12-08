<template>
  <div class="rating-stars">
<span v-for="i in 5" :key="i" class="star" @mouseover="hover = i" @mouseleave="hover=0" @click="$emit('update', i)">
<svg width="18" height="18" viewBox="0 0 24 24"><path :fill="i <= (hover || value) ? '#66E0FF' : '#444'" d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.402 8.168L12 18.897l-7.336 3.865 1.402-8.168L.132 9.21l8.2-1.192L12 .587z"/></svg>
</span>
  </div>
</template>


<script>
export default {
  props: { value: { type: Number, default: 0 } },
  data() { return { hover: 0 }; }
}
</script>


<style scoped>
.rating-stars { display:flex; gap:6px; }
.star svg { cursor:pointer; }
</style>