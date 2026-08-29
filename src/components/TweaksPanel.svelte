<script>
  import { state } from '../stores/appState.svelte.js';

  const themes = [
    { id: 'alabaster', label: 'Alabaster' },
    { id: 'noir', label: 'Noir' },
    { id: 'olive', label: 'Olive' }
  ];

  const currencies = ['USD', 'EUR', 'GBP'];
</script>

{#if state.tweaksOpen}
  <div class="tweaks-panel animate-fade-in">
    <div class="tweaks-head">
      <div class="tweaks-title">Tweaks</div>
      <button onclick={() => state.tweaksOpen = false} class="tweaks-close">✕</button>
    </div>

    <!-- Theme selection -->
    <div class="tweak-section">
      <div class="tweak-label">Atmosphere Mood</div>
      <div class="theme-buttons">
        {#each themes as t}
          <button
            onclick={() => state.theme = t.id}
            class="tweak-btn {state.theme === t.id ? 'active' : ''}"
          >
            {t.label}
          </button>
        {/each}
      </div>
    </div>

    <!-- Currency selection -->
    <div class="tweak-section">
      <div class="tweak-label">Currency Conversion</div>
      <div class="currency-buttons">
        {#each currencies as curr}
          <button
            onclick={() => state.currency = curr}
            class="tweak-btn {state.currency === curr ? 'active' : ''}"
          >
            {curr}
          </button>
        {/each}
      </div>
    </div>

    <!-- Fast Checkout Simulation Jumps -->
    <div class="tweak-section">
      <div class="tweak-label">Direct Checkout Simulation</div>
      <div class="checkout-jumps">
        <button
          onclick={() => { state.checkoutStep = 'shipping'; state.isDrawerOpen = true; }}
          class="jump-btn"
        >
          → Test Step 02 (Shipping Details)
        </button>
        <button
          onclick={() => { state.checkoutStep = 'payment'; state.isDrawerOpen = true; }}
          class="jump-btn"
        >
          → Test Step 03 (Instant Pay)
        </button>
      </div>
    </div>
  </div>
{/if}

<style>
  .tweaks-panel {
    position: fixed;
    bottom: 24px;
    right: 24px;
    width: 300px;
    background: var(--surface);
    border: 1px solid var(--border-hairline);
    border-radius: var(--radius-md);
    padding: 20px;
    box-shadow: var(--shadow-modal);
    z-index: 110;
    font-size: 13px;
  }

  .tweaks-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
  }

  .tweaks-title {
    font-weight: 700;
    font-size: 14px;
    letter-spacing: 0.04em;
  }

  .tweaks-close {
    color: var(--ink-muted);
  }

  .tweak-section {
    margin-bottom: 16px;
  }

  .tweak-section:last-child {
    margin-bottom: 0;
  }

  .tweak-label {
    display: block;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    color: var(--ink-muted);
    margin-bottom: 6px;
  }

  .theme-buttons {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 6px;
  }

  .currency-buttons {
    display: flex;
    gap: 6px;
  }

  .tweak-btn {
    flex: 1;
    padding: 6px;
    border-radius: var(--radius-sm);
    font-size: 12px;
    font-weight: 400;
    background: var(--surface-subtle);
    color: var(--ink);
    border: 1px solid var(--border-hairline);
    transition: all 0.2s ease;
  }

  .tweak-btn.active {
    font-weight: 600;
    background: var(--ink);
    color: var(--ground);
    border-color: var(--ink);
  }

  .checkout-jumps {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .jump-btn {
    padding: 8px;
    border-radius: var(--radius-sm);
    background: var(--surface-subtle);
    color: var(--ink);
    text-align: left;
    font-size: 12px;
    transition: background 0.2s ease;
  }

  .jump-btn:hover {
    background: var(--surface-chamois);
  }
</style>
