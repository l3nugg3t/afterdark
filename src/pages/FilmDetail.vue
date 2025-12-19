<template>
  <div class="film-detail">
    <router-link to="/films" class="back-btn">← Back to Films</router-link>

    <div v-if="film" class="film-content">
      <img :src="film.poster" :alt="film.title" class="film-poster" />

      <div class="film-text">
        <h1>{{ film.title }}</h1>
        <p>{{ film.director }}</p>
        <p>{{ film.description || 'No description available.' }}</p>

        <!-- Review Section -->
        <div class="review-section">
          <h2>Leave a Review</h2>
          <div class="star-rating">
  <span
      v-for="star in 5"
      :key="star"
      @click="newRating = star"
      :class="{ active: star <= newRating }"
  >
    ★
  </span>
          </div>

          <div class="review-form">
  <textarea
      v-model="newReview"
      placeholder="Write your review..."
  ></textarea>

            <button @click="submitReview">
              Submit Review
            </button>
          </div>

          <div class="reviews-list" v-if="reviews.length">
            <h3>Reviews:</h3>
            <div
                v-for="(review, index) in reviews"
                :key="index"
                class="review-card"
            >
              <div class="review-header">
                <span class="avatar">{{ review.avatar }}</span>
                <strong>{{ review.user }}</strong>
              </div>

              <div class="review-stars">
    <span v-for="star in 5" :key="star">
      {{ star <= review.rating ? "★" : "☆" }}
    </span>
              </div>

              <p>{{ review.text }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else>
      <p>Film not found.</p>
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
  name: "FilmDetail",
  props: ["id"],
  data() {
    return {
      films: [
        {
          id: 1,
          title: "Hereditary",
          poster: hereditary,
          director: "Directed by Ari Aster",
          description: "A grieving family is haunted by tragic and disturbing occurrences.",},
        {
          id: 2,
          title: "Midsommar",
          poster: midsommar,
          director: "Directed by Ari Aster",
          description: "A couple travels to Northern Europe to visit a rural hometown's fabled Swedish mid-summer festival. What begins as an idyllic retreat quickly devolves into an increasingly violent and bizarre competition at the hands of a pagan cult.", },
        {
          id: 3,
          title: "The Lighthouse",
          poster: lighthouse,
          director: "Directed by Robert Eggers, Max Eggers",
          description: "Two lighthouse keepers try to maintain their sanity while living on a remote and mysterious New England island in the 1890s.",},
        {
          id: 4,
          title: "Talk to Me",
          poster: talktome,
          director: "Directed by Michael Philippou, Danny Philippou",
          description: "When a group of friends discover how to conjure spirits using an embalmed hand, they become hooked on the new thrill, until one of them goes too far and unleashes terrifying supernatural forces.",},
        {
          id: 5,
          title: "Pearl",
          poster: pearl,
          director: "Directed by Ti West",
          description: "In 1918, a young woman on the brink of madness pursues stardom in a desperate attempt to escape the drudgery, isolation, and lovelessness of life on her parents' farm.",},
        {
          id: 6,
          title: "The Witch",
          poster: thewitch,
          director: "Directed by Robert Eggers",
          description: "An isolated Puritan family in 1630s New England comes unraveled by the forces of witchcraft and possession.",},

        {
          id: 7,
          title: "Titane",
          poster: titane,
          director: "Directed by Julia Ducournau",
          description: "A woman with a titanium plate fitted in her head and murderous intent on her mind embarks on a bizarre journey of identity and unconditional love when she's forced to go on the run.",},

        {
          id: 8,
          title: "Possessor",
          poster: possessor,
          director: "Directed by Brandon Cronenberg",
          description: "An agent works for a secretive organization that uses brain-implant technology to inhabit other people's bodies - ultimately driving them to commit assassinations for high-paying clients.,"},

        {
          id: 9,
          title: "Parasite",
          poster: parasite,
          director: "Directed by Bong Joon Ho",
          description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",},

        {
          id: 10,
          title: "Longlegs",
          poster: longlegs,
          director: "Directed by Osgood Perkins",
          description: "In pursuit of a serial killer, an FBI agent uncovers a series of occult clues that she must solve to end his terrifying killing spree.",},

        {
          id: 11,
          title: "Infinity Pool",
          poster: infinitypool,
          director: "Directed by Brandon Cronenberg",
          description: "James and Em Foster are enjoying an all-inclusive beach vacation in the fictional island of La Tolqa, when a fatal accident exposes the resort's perverse subculture of hedonistic tourism, reckless violence and surreal horrors.",},

        {
          id: 12,
          title: "Cuckoo",
          poster: cuckoo,
          director: "Directed by Tilman Singer",
          description: "A 17-year-old is forced to move with her family to a resort where things are not what they seem.",},

        {
          id: 13,
          title: "The Invisible Man",
          poster: invisibleman,
          director: "Directed by Leigh Whannell",
          description: "When Cecilia's abusive ex takes his own life and leaves her his fortune, she suspects his death was a hoax. As a series of coincidences turn lethal, Cecilia works to prove that she is being hunted by someone nobody can see.",},

        {
          id: 14,
          title: "Get Out",
          poster: getout,
          director: "Directed by Jordan Peele",
          description: "A young African-American visits his white girlfriend's parents for the weekend, where his simmering uneasiness about their reception of him eventually reaches a boiling point.",},

        {
          id: 15,
          title: "Sinister",
          poster: sinister,
          director: "Directed by Scott Derrickson",
          description: "A controversial true-crime writer finds a box of Super 8 home movies in his new home, revealing that the murder case he is currently researching could be the work of an unknown serial killer whose legacy dates back to the 1960s.",},

        {
          id: 16,
          title: "Paranormal Activity",
          poster: paranormalactivity,
          director: "Directed by Oren Peli",
          description: "After moving into a suburban home, a couple becomes increasingly disturbed by a nightly demonic presence.",},

        {
          id: 17,
          title: "The Black Phone",
          poster: theblackphone,
          director: "Directed by Scott Derrickson",
          description: "After being abducted and locked in a basement, a boy starts receiving calls on a disconnected phone from the killer's previous victims.",},

        {
          id: 18,
          title: "Speak No Evil",
          poster: speaknoevil,
          director: "Directed by James Watkins",
          description: "A family is invited to spend a whole weekend in a lonely home in the countryside, but as the weekend progresses, they realize that a dark side lies within the family who invited them.",},
      ],
      newReview: "",
      newRating: 0,

      reviews: [],

      mockUsers: [
        { name: "cinephile93", avatar: "🎬" },
        { name: "finalgirl", avatar: "🩸" },
        { name: "slowburnlover", avatar: "🔥" }
      ]
    };
  },
  computed: {
    film() {
      return this.films.find(f => f.id === Number(this.id));
    },
    storageKey() {
      return `reviews-film-${this.id}`;
    }
  },

  mounted() {
    const savedReviews = localStorage.getItem(this.storageKey);

    if (savedReviews) {
      this.reviews = JSON.parse(savedReviews);
    } else {
      this.reviews = this.mockUsers.map(user => ({
        user: user.name,
        avatar: user.avatar,
        rating: Math.floor(Math.random() * 2) + 4,
        text: "This film genuinely messed me up in the best way."
      }));

      localStorage.setItem(this.storageKey, JSON.stringify(this.reviews));
    }
  },

  methods: {
    submitReview() {
      if (!this.newReview.trim() || this.newRating === 0) return;

      this.reviews.unshift({
        user: "you",
        avatar: "👤",
        rating: this.newRating,
        text: this.newReview.trim()
      });

      localStorage.setItem(this.storageKey, JSON.stringify(this.reviews));

      this.newReview = "";
      this.newRating = 0;
    }
  }

};
</script>

<style scoped>
.film-detail {
  padding-top: 9rem;       /* 👈 space for fixed navbar */
  padding-left: 7rem;
  padding-right: 7rem;
  padding-bottom: 7rem;

  background-color: #000;
  color: #fff;
  font-family: Helvetica, Arial, sans-serif;
  min-height: 100vh;
}


.back-btn {
  display: inline-block;
  margin-bottom: 1rem;
  color: #ffffff;
  text-decoration: none;
  font-weight: bold;
}

.back-btn:hover {
  color: #13533e;
}

.film-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.film-poster {
  max-width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  border-radius: 8px;
}

.film-text h1 {
  font-size: 2rem;
  text-transform: uppercase;
  font-weight: 300;
  margin-bottom: 1rem;
}

.film-text p {
  font-size: 1rem;
  margin-bottom: 2rem;
  color: #ccc;
}

textarea {
  width: 100%;
  max-width: 500px;
  min-height: 80px;
  padding: 0.5rem;
  border-radius: 4px;
  border: none;
  resize: vertical;
  margin-bottom: 0.5rem;
}

button {
  background-color: #13533e;
  color: #fff;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  align-items: flex-start;
}

button:hover {
  background-color: #13533EFF;
}

.reviews-list ul {
  list-style: disc;
  padding-left: 1.5rem;
}

@media (min-width: 600px) {
  .film-content {
    flex-direction: row;
    gap: 2rem;
    align-items: flex-start;
  }

  .film-poster {
    flex: 0 0 320px;
    max-width: 320px;
  }

  .film-text {
    flex: 1;
  }
}

.star-rating span {
  font-size: 1.5rem;
  padding-bottom: 1.5rem;
  cursor: pointer;
  color: #555;
}

.star-rating span.active {
  color: #f5c518;
}

.review-card {
  background: #111;
  padding: 1rem;
  border-radius: 6px;
  margin-top: 1rem;
}

.review-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.avatar {
  font-size: 1.5rem;
}

.review-stars {
  color: #f5c518;
  margin: 0.3rem 0;
}

.review-form {
  display: flex;
  padding-top: 1rem;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
}

.review-form button {
  align-self: flex-start;
}

@media (max-width: 768px) {
  .film-detail {
    padding-top: 11rem;    /* 👈 navbar + breathing room */
    padding-left: 1.5rem;
    padding-right: 1.5rem;
    padding-bottom: 3rem;
  }
}
.filmdetail-hero  { background-image: url("../assets/hero-detail.jpg"); }

</style>



