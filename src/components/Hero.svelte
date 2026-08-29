<script>
  import { state } from '../stores/appState.svelte.js';
  import { PRODUCTS_DATA } from '../data/products.js';

  const spotlightProduct = PRODUCTS_DATA[0];
</script>

<section class="hero-section">
  <div class="container">
    <div class="hero-grid">
      
      <!-- Left Narrative -->
      <div class="hero-narrative">
        <div class="pill-tag hero-badge">
          <span class="badge-dot">●</span> Edition 2026 Collection
        </div>

        <h1 class="hero-headline">
          Artifacts for the deliberate home.
        </h1>

        <p class="hero-description serif">
          Honest sand-cast metals, hand-turned ceramics, and Belgian loom linens engineered to age with patina rather than obsolescence.
        </p>

        <div class="hero-cta-group">
          <a href="#curation" class="primary-cta">
            <span>Explore Catalog</span>
            <span>↓</span>
          </a>

          <button 
            onclick={() => state.openQuickView(spotlightProduct)}
            class="secondary-cta"
          >
            <span>Featured Vessel Study</span>
            <span class="arrow-accent">→</span>
          </button>
        </div>

        <!-- Provenance Metrics -->
        <div class="hero-metrics">
          <div class="metric-block">
            <div class="metric-label">Materials</div>
            <div class="metric-val">Earth, Brass & Pure Flax</div>
          </div>
          <div class="metric-block">
            <div class="metric-label">Batch Production</div>
            <div class="metric-val">Numbered Limited Runs</div>
          </div>
          <div class="metric-block">
            <div class="metric-label">Frictionless</div>
            <div class="metric-val">Instant Single-Page Pay</div>
          </div>
        </div>
      </div>

      <!-- Right Spotlight Visual Stage -->
      <div class="hero-stage">
        <div class="stage-card">
          <div class="img-zoom-box stage-img-box">
            <img 
              src={spotlightProduct.image} 
              alt={spotlightProduct.title}
            />
          </div>

          <!-- Floating Interactive Card -->
          <div class="stage-overlay-card">
            <div>
              <div class="spotlight-tag">Spotlight 01</div>
              <div class="spotlight-title serif">{spotlightProduct.title}</div>
            </div>
            <button 
              onclick={() => state.addToBag(spotlightProduct)}
              class="quick-bag-btn"
            >
              Quick Bag • {state.formatPrice(spotlightProduct.price)}
            </button>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

<style>
  .hero-section {
    padding: 60px 0 80px;
    border-bottom: 1px solid var(--border-hairline);
  }

  .hero-grid {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: 40px;
    align-items: center;
  }

  .hero-narrative {
    grid-column: span 7;
  }

  .hero-badge {
    margin-bottom: 20px;
  }

  .badge-dot {
    color: var(--accent);
  }

  .hero-headline {
    font-size: clamp(38px, 5.5vw, 68px);
    line-height: 1.08;
    letter-spacing: -0.02em;
    margin-bottom: 24px;
    color: var(--ink);
  }

  .hero-description {
    font-size: 19px;
    color: var(--ink-secondary);
    line-height: 1.6;
    max-width: 520px;
    margin-bottom: 36px;
    font-style: italic;
  }

  .hero-cta-group {
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  }

  .primary-cta {
    background: var(--ink);
    color: var(--ground);
    padding: 14px 28px;
    border-radius: var(--radius-pill);
    font-weight: 600;
    font-size: 14px;
    letter-spacing: 0.02em;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: transform 0.2s ease, opacity 0.2s ease;
  }

  .primary-cta:hover {
    opacity: 0.92;
    transform: translateY(-1px);
  }

  .secondary-cta {
    padding: 14px 24px;
    border-radius: var(--radius-pill);
    background: var(--surface);
    border: 1px solid var(--border-hairline);
    color: var(--ink);
    font-weight: 500;
    font-size: 14px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: all 0.2s ease;
  }

  .secondary-cta:hover {
    border-color: var(--ink);
    transform: translateY(-1px);
  }

  .arrow-accent {
    color: var(--ink-muted);
  }

  .hero-metrics {
    display: flex;
    gap: 32px;
    margin-top: 48px;
    padding-top: 28px;
    border-top: 1px solid var(--border-hairline);
    flex-wrap: wrap;
  }

  .metric-label {
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--ink-muted);
  }

  .metric-val {
    font-size: 13px;
    font-weight: 500;
    margin-top: 2px;
  }

  .hero-stage {
    grid-column: span 5;
  }

  .stage-card {
    position: relative;
    background: var(--surface-chamois);
    padding: 16px;
    border-radius: var(--radius-md);
    border: 1px solid var(--border-hairline);
    box-shadow: var(--shadow-elevated);
  }

  .stage-img-box {
    border-radius: var(--radius-sm);
    height: 480px;
  }

  .stage-overlay-card {
    position: absolute;
    bottom: 32px;
    left: 32px;
    right: 32px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(12px);
    padding: 16px 20px;
    border-radius: var(--radius-sm);
    display: flex;
    align-items: center;
    justify-content: space-between;
    border: 1px solid rgba(0, 0, 0, 0.06);
    color: #181716;
    box-shadow: var(--shadow-subtle);
  }

  .spotlight-tag {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #888;
  }

  .spotlight-title {
    font-size: 17px;
    font-weight: 500;
  }

  .quick-bag-btn {
    background: #181716;
    color: #fff;
    padding: 9px 18px;
    border-radius: 9999px;
    font-size: 12px;
    font-weight: 600;
    transition: opacity 0.2s ease;
  }

  .quick-bag-btn:hover {
    opacity: 0.9;
  }

  @media (max-width: 960px) {
    .hero-narrative {
      grid-column: span 12;
    }
    .hero-stage {
      grid-column: span 12;
    }
    .stage-img-box {
      height: 380px;
    }
  }
</style>
