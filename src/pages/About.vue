<template>
    <div class="about">
      <!-- HERO -->
      <section class="about-hero">
        <div class="hero-overlay">
          <h1 class="hero-title">About After Dark</h1>
        </div>
      </section>

      <!-- BODY -->
      <main class="about-content">
        <div class="blurb">
          <p>
            After Dark is a curated space for people who are drawn to cinema that lingers long after the screen goes dark. It’s for films that unsettle, challenge, and reward patience—stories that live in atmosphere, tension, and the quiet moments in between. Built with late-night viewing in mind, After Dark encourages slow browsing, thoughtful reflection, and personal interpretation rather than endless scrolling or surface-level ratings.
          </p>

          <p>
            Inspired by the visual and emotional language of studios like A24 and NEON, the site favors simplicity over noise. Posters are treated as objects, typography is intentional, and the interface stays out of the way so the films can speak for themselves. After Dark isn’t about keeping up with everything—it’s about sitting with what resonates, revisiting what haunts you, and sharing perspectives with others who appreciate cinema that takes risks and leaves a mark.
          </p>
        </div>

        <!-- SUBSCRIBE BOX -->
        <section class="subscribe-card">
          <h2 class="subscribe-title">Subscribe to After Dark Newsletter</h2>
          <p class="subscribe-subtitle">
            Join our newsletter to stay up to date on features and releases
          </p>
          <button class="subscribe-btn">SUBSCRIBE</button>
        </section>
      </main>
    </div>
  </template>

  <script>
    export default { name: "About" }
  </script>

  <style scoped>
    /* Page base */
    .about {
      background: #000;
      color: #fff;
      min-height: 100vh;
      font-family: Helvetica, Arial, sans-serif;
    }

    /* HERO */
    .about-hero {
      /* half to 3/4 of the viewport */
      height: min(50vh, 520px);
      width: 100%;

      background-image: url("../assets/about-hero.jpg");
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;

      position: relative;

      /* room for fixed navbar overlay */
      padding-top: 64px;
      box-sizing: border-box;
    }

    /* dark overlay so text reads */
    .about-hero::before {
      content: "";
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.45);
    }

    /* Title bottom-left overlay */
    .hero-overlay {
      position: absolute;
      left: clamp(1.25rem, 4vw, 3rem);
      right: clamp(1.25rem, 4vw, 3rem);
      bottom: clamp(1.25rem, 4vw, 3rem);
      z-index: 1;
    }

    .hero-title {
      margin: 0;
      text-transform: uppercase;
      font-weight: 300;
      letter-spacing: 0.6px;
      line-height: 1.05;
      font-size: clamp(2rem, 4.2vw, 3.4rem);
    }

    .about-content {
      padding: clamp(1rem, 3vw, 2rem) clamp(1.25rem, 4vw, 3rem);
      width: 100%;
      box-sizing: border-box;
    }

    .blurb p {
      margin: 0 0 0.75rem 0; /* tighter paragraph spacing */
      color: #ccc;
      font-size: clamp(1rem, 1.4vw, 1.15rem);
      line-height: 1.7;
    }

    /* Subscribe card */
    .subscribe-card {
      margin-top: 2.5rem;
      margin-left: 0;      /* ✅ ensure no accidental centering */
      margin-right: 0;

      width: 100%;         /* ✅ aligns with blurbs */
      max-width: none;     /* ✅ remove the “pushed right” feel */

      padding: 1.5rem;
      border-radius: 10px;
      background: #0f0f0f;
      border: 1px solid rgba(255, 255, 255, 0.06);
      box-sizing: border-box;
    }

    .subscribe-title {
      margin: 0 0 0.5rem 0;
      font-weight: 300;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      font-size: clamp(1.1rem, 2vw, 1.4rem);
    }

    .subscribe-subtitle {
      margin: 0 0 1.25rem 0;
      color: #bbb;
      font-size: 0.95rem;
      line-height: 1.5;
    }

    /* Button */
    .subscribe-btn {
      background: #13533E;
      color: #fff;
      border: none;
      border-radius: 4px;
      padding: 0.55rem 0.9rem;
      font-size: 0.75rem;
      letter-spacing: 1px;
      text-transform: uppercase;
      cursor: pointer;
      opacity: 0.9;
    }

    .subscribe-btn:hover {
      opacity: 1;
    }

    /* Mobile tweaks */
    @media (max-width: 600px) {
      .about-hero {
        height: 62vh;
      }

      .subscribe-card {
        padding: 1rem;
      }
    }
  </style>
