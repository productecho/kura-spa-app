<script>
  import { state } from '../stores/appState.svelte.js';
</script>

<footer class="studio-footer">
  <div class="container">
    
    <div class="footer-grid">
      <!-- Col 1: Brand Info -->
      <div class="brand-col">
        <div class="footer-brand-title serif">
          KURA OBJECTS
        </div>
        <p class="footer-brand-desc">
          A curated single-page studio for physical daily goods. Designed with tactile care and frictionless instant checkout.
        </p>
      </div>

      <!-- Col 2: Index -->
      <div class="links-col">
        <div class="col-heading">Index</div>
        <div class="links-list">
          <a href="#curation" onclick={() => state.activeCategory = 'Ceramics'}>Ceramics</a>
          <a href="#curation" onclick={() => state.activeCategory = 'Objects'}>Brass Objects</a>
          <a href="#curation" onclick={() => state.activeCategory = 'Textiles'}>Flax Linens</a>
          <a href="#curation" onclick={() => state.activeCategory = 'Rituals'}>Incense Rituals</a>
        </div>
      </div>

      <!-- Col 3: Studio -->
      <div class="links-col">
        <div class="col-heading">Studio</div>
        <div class="links-list">
          <a href="#craft">About Kura</a>
          <a href="#craft">Craft Archive</a>
          <a href="#craft">Care Guides</a>
          <a href="#craft">Press Inquiry</a>
        </div>
      </div>

      <!-- Col 4: Newsletter -->
      <div class="newsletter-col">
        <div class="col-heading">Studio Dispatch</div>
        <p class="newsletter-desc">
          Quarterly notices of new studio releases and kiln firings.
        </p>
        <div class="newsletter-form">
          <input 
            type="email" 
            placeholder="curator@studio.com" 
            class="custom-input newsletter-input" 
          />
          <button 
            onclick={() => state.showToast('Subscribed to quarterly studio dispatches.')}
            class="newsletter-btn"
          >
            Join
          </button>
        </div>
      </div>
    </div>

    <!-- Bottom Legal Bar -->
    <div class="footer-legal-bar">
      <div>© 2026 KURA OBJECTS INC. • ALL RIGHTS RESERVED</div>
      <div class="legal-links">
        <span>Privacy Policy</span>
        <span>Terms of Craft</span>
        <span>Carbon Declaration</span>
      </div>
    </div>

  </div>
</footer>

<style>
  .studio-footer {
    background: var(--ground);
    border-top: 1px solid var(--border-hairline);
    padding: 60px 0 32px;
  }

  .footer-grid {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: 32px;
    margin-bottom: 48px;
  }

  .brand-col {
    grid-column: span 5;
  }

  .footer-brand-title {
    font-size: 22px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 8px;
  }

  .footer-brand-desc {
    font-size: 13px;
    color: var(--ink-secondary);
    max-width: 340px;
    line-height: 1.6;
  }

  .links-col {
    grid-column: span 2;
  }

  .col-heading {
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: 14px;
    color: var(--ink-muted);
  }

  .links-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-size: 13px;
  }

  .links-list a {
    transition: color 0.2s ease;
  }

  .links-list a:hover {
    color: var(--accent);
  }

  .newsletter-col {
    grid-column: span 3;
  }

  .newsletter-desc {
    font-size: 12px;
    color: var(--ink-secondary);
    margin-bottom: 12px;
  }

  .newsletter-form {
    display: flex;
    gap: 8px;
  }

  .newsletter-input {
    padding: 8px 12px;
    font-size: 12px;
  }

  .newsletter-btn {
    background: var(--ink);
    color: var(--ground);
    padding: 8px 14px;
    border-radius: var(--radius-sm);
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    transition: opacity 0.2s ease;
  }

  .newsletter-btn:hover {
    opacity: 0.9;
  }

  .footer-legal-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 24px;
    border-top: 1px solid var(--border-hairline);
    font-size: 12px;
    color: var(--ink-muted);
    flex-wrap: wrap;
    gap: 12px;
  }

  .legal-links {
    display: flex;
    gap: 20px;
  }

  @media (max-width: 900px) {
    .brand-col {
      grid-column: span 12;
    }
    .links-col {
      grid-column: span 6;
    }
    .newsletter-col {
      grid-column: span 12;
    }
  }
</style>
