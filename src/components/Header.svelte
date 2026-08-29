<script>
  import { state } from '../stores/appState.svelte.js';
</script>

{#if !state.bannerDismissed}
  <div class="announcement-banner">
    <div class="banner-content">
      <span class="banner-badge">COMPLIMENTARY SHIPPING</span>
      <span>All studio orders over {state.formatPrice(150)} qualify for tracked express courier dispatch.</span>
    </div>
    <button 
      onclick={() => state.bannerDismissed = true} 
      class="banner-close"
      title="Dismiss announcement"
    >
      ✕
    </button>
  </div>
{/if}

<header class="masthead">
  <div class="container masthead-inner">
    <!-- Navigation Links -->
    <nav class="nav-links">
      <a href="#curation" class="nav-link">Curation</a>
      <a href="#craft" class="nav-link">Provenance</a>
      <a href="#rituals" class="nav-link">Studio Note</a>
    </nav>

    <!-- Brand Centermark -->
    <div class="brand-center">
      <button 
        onclick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
        class="brand-mark"
      >
        <span class="brand-title">KURA</span>
        <span class="brand-subtitle">Objects & Living</span>
      </button>
    </div>

    <!-- Right Controls: Tweaks & Bag -->
    <div class="nav-actions">
      <button 
        onclick={() => state.tweaksOpen = true}
        class="pill-tag tweaks-trigger"
        title="Open Studio Tweaks Panel"
      >
        <span class="pulse-dot"></span>
        <span>Tweaks</span>
      </button>

      <!-- Bag Button with Realtime Badge -->
      <button 
        onclick={() => { state.checkoutStep = 'bag'; state.isDrawerOpen = true; }}
        class="bag-btn"
      >
        <span class="bag-label">Bag</span>
        <span class="bag-count">{state.totalItemsCount}</span>
      </button>
    </div>
  </div>
</header>

<style>
  .announcement-banner {
    background: var(--ink);
    color: var(--ground);
    padding: 8px 24px;
    font-size: 12px;
    letter-spacing: 0.04em;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: all 0.3s ease;
  }

  .banner-content {
    margin: 0 auto;
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
    justify-content: center;
  }

  .banner-badge {
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-size: 11px;
    color: var(--accent);
  }

  .banner-close {
    color: var(--ink-faint);
    font-size: 14px;
    line-height: 1;
    padding: 4px;
  }

  .masthead {
    position: sticky;
    top: 0;
    z-index: 40;
    background: var(--ground);
    border-bottom: 1px solid var(--border-hairline);
    backdrop-filter: blur(16px);
    transition: background-color 0.3s ease;
  }

  .masthead-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 76px;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 28px;
  }

  .nav-link {
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.02em;
    opacity: 0.85;
    transition: opacity 0.2s ease;
  }

  .nav-link:hover {
    opacity: 1;
    color: var(--accent);
  }

  .brand-center {
    text-align: center;
  }

  .brand-mark {
    display: flex;
    flex-direction: column;
    align-items: center;
    color: inherit;
  }

  .brand-title {
    font-family: var(--font-display);
    font-size: 26px;
    letter-spacing: 0.12em;
    font-weight: 400;
    text-transform: uppercase;
    line-height: 1;
  }

  .brand-subtitle {
    font-family: var(--font-sans);
    font-size: 9px;
    letter-spacing: 0.24em;
    color: var(--ink-muted);
    text-transform: uppercase;
    margin-top: 2px;
  }

  .nav-actions {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .tweaks-trigger {
    background: transparent;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .tweaks-trigger:hover {
    border-color: var(--ink);
  }

  .pulse-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent);
  }

  .bag-btn {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 16px;
    border-radius: var(--radius-pill);
    background: var(--surface);
    border: 1px solid var(--border-hairline);
    box-shadow: var(--shadow-subtle);
    transition: all 0.2s ease;
  }

  .bag-btn:hover {
    border-color: var(--ink);
    transform: translateY(-1px);
  }

  .bag-label {
    font-size: 13px;
    font-weight: 600;
  }

  .bag-count {
    background: var(--ink);
    color: var(--ground);
    font-size: 11px;
    font-weight: 700;
    border-radius: 9999px;
    padding: 2px 8px;
    min-width: 20px;
    text-align: center;
  }

  @media (max-width: 680px) {
    .nav-links {
      display: none;
    }
  }
</style>
