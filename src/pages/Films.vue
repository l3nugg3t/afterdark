<template>
  <div class="films-page">
    <div v-for="studio in studios" :key="studio.name" class="studio-section">
      <h2 class="studio-title">{{ studio.name }}</h2>
      <div class="films-row">
        <!-- Make the entire card clickable using router-link -->
        <router-link
            v-for="film in studio.films"
            :key="film.id"
            :to="`/films/${film.id}`"
            class="film-card"
        >
          <div class="poster-wrap">
            <img :src="film.poster" :alt="film.title" class="poster" />
          </div>

          <p class="film-title">{{ film.title }} ({{ film.year }})</p>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import midsommar from "../assets/a24/midsommar.jpg";
import hereditary from "../assets/a24/hereditary.jpg";
import lighthouse from "../assets/a24/thelighthouse.jpg";
import talktome from "../assets/a24/talktome.jpg";
import pearl from "../assets/a24/pearl.jpg";
import thewitch from "../assets/a24/thewitch.jpg";

import titane from "../assets/neon/titane.jpg";
import possessor from "../assets/neon/possessor.jpeg";
import parasite from "../assets/neon/parasite.jpg";
import longlegs from "../assets/neon/longlegs.jpg";
import infinitypool from "../assets/neon/infinitypool.jpg";
import cuckoo from "../assets/neon/cuckoo.webp";

import invisibleman from "../assets/blumhouse/theinvisibleman.jpg";
import getout from "../assets/blumhouse/getout.jpg";
import sinister from "../assets/blumhouse/sinister.jpg";
import paranormalactivity from "../assets/blumhouse/paranormalactivity.jpg";
import theblackphone from "../assets/blumhouse/theblackphone.jpg";
import speaknoevil from "../assets/blumhouse/speaknoevil.jpg";

export default {
  name: "FilmsPage",
  data() {
    return {
      studios: [
        {
          name: "A24 Horror",
          films: [
            { id: 1, title: "Hereditary", year: 2018, poster: hereditary },
            { id: 2, title: "Midsommar", year: 2019, poster: midsommar },
            { id: 3, title: "The Lighthouse", year: 2019, poster: lighthouse },
            { id: 4, title: "Talk to Me", year: 2022, poster: talktome },
            { id: 5, title: "Pearl", year: 2022, poster: pearl },
            { id: 6, title: "The Witch", year: 2019, poster: thewitch }
          ]
        },
        {
          name: "NEON",
          films: [
            { id: 7, title: "Titane", year: 2021, poster: titane },
            { id: 8, title: "Possessor", year: 2020, poster: possessor },
            { id: 9, title: "Parasite", year: 2019, poster: parasite },
            { id: 10, title: "Longlegs", year: 2024, poster: longlegs },
            { id: 11, title: "Infinity Pool", year: 2023, poster: infinitypool },
            { id: 12, title: "Cuckoo", year: 2024, poster: cuckoo }
          ]
        },
        {
          name: "Blumhouse",
          films: [
            { id: 13, title: "The Invisible Man", year: 2020, poster: invisibleman },
            { id: 14, title: "Get Out", year: 2017, poster: getout },
            { id: 15, title: "Sinister", year: 2012, poster: sinister },
            { id: 16, title: "Paranormal Activity", year: 2007, poster: paranormalactivity },
            { id: 17, title: "The Black Phone", year: 2021, poster: theblackphone},
            { id: 18, title: "Speak No Evil", year: 2024, poster: speaknoevil}
          ]
        }
      ]
    };
  }
};
</script>

<style scoped>
html, body {
  background-color: #000 !important;
}

.films-page,
.films-page * {
  font-family: Helvetica, Arial, sans-serif !important;
}

.films-page {
  padding: 7rem;
  background-color: #000;
  min-height: 100vh;
  color: #fff;
}

.films-row {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 2rem;
  width: 100%;
}

.film-card {
  text-align: center;
  width: 100%;
  text-decoration: none;
  color: inherit;
}

.poster-wrap {
  width: 100%;
  aspect-ratio: 2 / 3; /* classic movie poster */
  overflow: hidden;
  border-radius: 8px;
}

.poster {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.film-card {
  max-width: 240px;
  width: 100%;
  margin: 0 auto;
}

.film-card:hover .poster {
  transform: scale(1.03);
  transition: transform 0.3s ease;
}

.studio-section {
  margin-bottom: 2rem;
}

.studio-title {
  font-size: 1.8rem;
  margin-bottom: 1rem;
  position: relative;
  display: inline-block;
}

.studio-title::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 100%;
  height: 2px;
  background-color: #13533E;
  box-shadow: 0 0 8px #13533E55;
  opacity: 0.8;
}

.film-title {
  margin-top: 0.5rem;
  font-size: 0.9rem;
}
</style>
