<template>
  <div class="profile-page">
    <!-- Banner Hero -->
    <section class="profile-hero">
      <div class="hero-overlay">
        <div class="profile-header">
          <!-- Avatar (SVG or PNG) -->
          <img
              class="profile-avatar"
              src="../assets/profile-avatar.svg"
              alt="Profile avatar"
          />

          <div class="profile-meta">
            <h1 class="username">L3</h1>
            <p class="bio">
              Late-night horror watcher. Slow burns, neon dread, and doomed families.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 1: Top Picks -->
    <section class="section section-top">
      <div class="top-picks-inner">
        <p class="section-kicker">Your Top Picks</p>

        <div class="top-grid">
          <router-link
              v-for="film in topPicks"
              :key="film.id"
              :to="`/films/${film.id}`"
              class="film-mini film-link"
              aria-label="Open film details"
          >
            <div class="poster-wrap">
              <img :src="film.poster" :alt="film.title" class="poster" />
            </div>

            <div class="film-caption">
              <div class="film-name">{{ film.title }}</div>
              <div class="film-year">{{ film.year }}</div>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Section 2: Recent Activity -->
    <section class="section">
      <h2 class="section-title centered">Recent Activity</h2>

      <div class="activity-grid">
        <router-link
            class="activity-card activity-link"
            v-for="item in recentActivity"
            :key="item.id"
            :to="`/films/${item.id}`"
            aria-label="Open film details"
        >
          <div class="poster-wrap small">
            <img :src="item.poster" :alt="item.title" class="poster" />
          </div>

          <div class="activity-meta">
            <div class="meta-left">
              <img
                  class="mini-avatar"
                  src="../assets/profile-avatar.svg"
                  alt="mini avatar"
              />
              <div class="stars" :aria-label="`${item.stars} out of 5`">
                <span v-for="n in 5" :key="n">{{ n <= item.stars ? "★" : "☆" }}</span>
              </div>
            </div>

            <div class="meta-right">
              <span class="date">{{ item.date }}</span>
              <img
                  class="review-icon"
                  src="../assets/icon-review.svg"
                  alt="review icon"
              />
            </div>
          </div>
        </router-link>
      </div>
    </section>

    <!-- Section 3: Your Reviews -->
    <section class="section section-reviews">
      <h2 class="section-title">Your Reviews</h2>

      <div class="reviews-list">
        <router-link
            class="review-row review-link"
            v-for="r in yourReviews"
            :key="r.id"
            :to="`/films/${r.id}`"
            aria-label="Open film details"
        >
          <div class="review-poster">
            <img :src="r.poster" :alt="r.title" />
          </div>

          <div class="review-body">
            <h3 class="review-title">
              {{ r.title }} <span class="review-year">{{ r.year }}</span>
            </h3>
            <p class="review-text">{{ r.text }}</p>

            <div class="review-footer">
              <span class="read-more">READ MORE</span>
              <span class="chev">›</span>
            </div>
          </div>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script>
import hereditary from "../assets/a24/hereditary.jpg";
import midsommar from "../assets/a24/midsommar.jpg";
import thewitch from "../assets/a24/thewitch.jpg";
import parasite from "../assets/neon/parasite.jpg";

import longlegs from "../assets/neon/longlegs.jpg";
import titane from "../assets/neon/titane.jpg";
import infinitypool from "../assets/neon/infinitypool.jpg";
import getout from "../assets/blumhouse/getout.jpg";
import sinister from "../assets/blumhouse/sinister.jpg";
import speaknoevil from "../assets/blumhouse/speaknoevil.jpg";

export default {
  name: "Profile",
  data() {
    return {
      topPicks: [
        { id: 1, title: "Hereditary", year: 2018, poster: hereditary },
        { id: 2, title: "Midsommar", year: 2019, poster: midsommar },
        { id: 6, title: "The Witch", year: 2015, poster: thewitch },
        { id: 9, title: "Parasite", year: 2019, poster: parasite }
      ],

      // IMPORTANT: ids must match your Films.vue / FilmDetail ids
      recentActivity: [
        { id: 10, title: "Longlegs", poster: longlegs, stars: 4, date: "Oct 31" },
        { id: 7, title: "Titane", poster: titane, stars: 5, date: "Oct 31" },
        { id: 11, title: "Infinity Pool", poster: infinitypool, stars: 4, date: "Oct 31" },
        { id: 14, title: "Get Out", poster: getout, stars: 5, date: "Oct 31" },
        { id: 15, title: "Sinister", poster: sinister, stars: 4, date: "Oct 31" },
        { id: 18, title: "Speak No Evil", poster: speaknoevil, stars: 3, date: "Oct 31" }
      ],

      yourReviews: [
        {
          id: 1,
          title: "Hereditary",
          year: 2018,
          poster: hereditary,
          text: "The kind of family dynamic and lore that makes you feel grateful that your family isn't that bat shit crazy."
        },
        {
          id: 9,
          title: "Parasite",
          year: 2019,
          poster: parasite,
          text: "Eating the rich at its finest here, folks."
        }
      ]
    };
  }
};
</script>

<style scoped>
/* Brand base */
.profile-page {
  background: #000;
  color: #fff;
  min-height: 100vh;
  font-family: Helvetica, Arial, sans-serif;
}

/* ===== HERO (Banner) ===== */
.profile-hero {
  height: min(36vh, 320px); /* thinner banner */
  width: 100%;
  position: relative;
  box-sizing: border-box;

  background-image: url("../assets/hero-profile.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  /* room for fixed navbar overlay */
  padding-top: 64px;
}

/* overlay for readability */
.profile-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
}

.hero-overlay {
  position: absolute;
  left: 0;
  right: 0;
  bottom: clamp(1.25rem, 3vw, 2.25rem);
  z-index: 1;

  /* match .section container */
  max-width: 72rem;
  margin: 0 auto;
  padding: 0 clamp(1.25rem, 4vw, 3rem);
}

/* avatar + text row */
.profile-header {
  display: flex;
  align-items: flex-end;
  gap: 1.25rem;
}

.profile-avatar {
  width: 64px;
  height: 64px;
  border-radius: 999px;
  object-fit: cover;
  display: block;

  /* subtle “lift” like Discord */
  box-shadow: 0 0 18px rgba(19, 83, 62, 0.35);
}

.profile-meta {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.username {
  margin: 0;
  font-size: clamp(1.6rem, 3.2vw, 2.4rem);
  line-height: 1.05;
  font-weight: 300;
  letter-spacing: 0.6px;
  text-transform: uppercase;
}

.bio {
  margin: 0;
  color: #cfcfcf;
  font-size: 0.95rem;
  line-height: 1.4;
  max-width: 52rem;
}

/* ===== Sections ===== */
.section {
  padding: clamp(1.25rem, 4vw, 3rem);
  max-width: 72rem;
  margin-left: auto;
  margin-right: auto;
}

.section-top {
  padding-top: 1.25rem;
}

.section-kicker {
  margin: 0 0 1rem 0;
  font-weight: 700;
  letter-spacing: 0.4px;
  color: #fff;
}

.section-title {
  margin: 0 0 1rem 0;
  text-align: left;
}

.centered {
  text-align: center;
}

/* ===== Top Picks (4 posters) ===== */
.top-grid {
  --card: 260px;
  display: grid;
  grid-template-columns: repeat(4, var(--card));
  gap: 1.25rem;
  justify-content: start;
  align-items: start;
}

.top-picks-inner {
  max-width: 72rem;
  margin: 0 auto;
  padding-right: 3rem;
}

.film-mini {
  width: var(--card);
  text-align: center;
  margin: 0;
}

.poster-wrap {
  width: 100%;
  aspect-ratio: 2 / 3;
  overflow: hidden;
  border-radius: 14px;
  background: #0f0f0f;
}

.poster-wrap.small {
  border-radius: 8px;
}

.poster {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

.film-caption {
  margin-top: 0.6rem;
}

.film-name {
  font-size: 0.85rem;
}

.film-year {
  font-size: 0.75rem;
}

/* Shared link reset */
.film-link,
.activity-link,
.review-link {
  text-decoration: none;
  color: inherit;
  display: block;
}

/* ===== Recent Activity (6 items) ===== */
.activity-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 1.5rem;
  align-items: start;
  justify-items: center;
}

.activity-card {
  width: 100%;
  max-width: 180px;
}

.activity-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  margin-top: 0.6rem;
  font-size: 0.75rem;
  color: #bdbdbd;
}

.meta-left {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.mini-avatar {
  width: 16px;
  height: 16px;
  border-radius: 999px;
  object-fit: cover;
  opacity: 0.9;
}

.stars {
  letter-spacing: 1px;
  color: #f5c518;
  transform: translateY(-1px);
}

.meta-right {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.review-icon {
  width: 16px;
  height: 16px;
  opacity: 0.85;
}

/* ===== Reviews list ===== */
.section-reviews {
  padding-bottom: 4rem;
}

.reviews-list {
  display: grid;
  gap: 1.5rem;
  max-width: 64rem;
}

.review-row {
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: 1rem;
  align-items: start;

  padding: 1.25rem;
  border-radius: 10px;
  background: #0f0f0f;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.review-poster img {
  width: 96px;
  height: 128px;
  object-fit: cover;
  border-radius: 8px;
  display: block;
}

.review-title {
  margin: 0 0 0.5rem 0;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  font-size: 1.05rem;
}

.review-year {
  color: #aaa;
  font-size: 0.9rem;
  margin-left: 0.35rem;
  text-transform: none;
}

.review-text {
  margin: 0 0 0.9rem 0;
  color: #cfcfcf;
  line-height: 1.55;
  font-size: 0.95rem;
}

.review-footer {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #13533E;
  font-size: 0.75rem;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.chev {
  transform: translateY(-1px);
}

/* ===== Responsive ===== */
@media (max-width: 1000px) {
  .top-grid {
    --card: 200px;
    grid-template-columns: repeat(2, var(--card));
    gap: 1.25rem;
  }

  .activity-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .top-grid {
    --card: 160px;
    gap: 1rem;
  }

  .profile-hero {
    height: 32vh;
  }

  .profile-avatar {
    width: 56px;
    height: 56px;
  }

  .activity-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.1rem;
  }

  .review-row {
    grid-template-columns: 80px 1fr;
  }

  .review-poster img {
    width: 80px;
    height: 110px;
  }
}
</style>
