<template>
  <div class="films-page">

    <div class="page-hero films-hero">
      <div class="page-hero-inner">
        <h1>Films</h1>
        <p>Browse different studios and dive into the details.</p>
      </div>
    </div>

    <div class="page-content">
      <div v-for="studio in studios" :key="studio.name" class="studio-section">
        <h2 class="studio-title">{{ studio.name }}</h2>
        <div class="films-row">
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
          name: "A24",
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
.page-hero {
  height: min(52vh, 520px);
  width: 100%;
  display: flex;
  align-items: flex-end;

  padding: clamp(1.25rem, 4vw, 3rem);
  box-sizing: border-box;

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  position: relative;

  /* room for fixed navbar overlay */
  padding-top: 64px;
}

.page-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
}

.page-hero-inner {
  position: relative;
  z-index: 1;
  max-width: 60rem;
  color: #fff;
  font-family: Helvetica, Arial, sans-serif;
  text-transform: uppercase;
  font-weight: 300;
}

.page-hero-inner h1 {
  margin: 0;
  font-size: clamp(2rem, 4.2vw, 3.4rem);
  line-height: 1.05;
  letter-spacing: 0.6px;
}

.page-hero-inner p {
  margin: 0.75rem 0 0 0;
  text-transform: none;
  color: #ccc;
  font-size: clamp(1rem, 1.6vw, 1.15rem);
}

.films-hero {
  background-image: url("../assets/hero-films.jpg");
}

.page-content {
  padding: clamp(1.5rem, 4vw, 3rem);
}


</style>
