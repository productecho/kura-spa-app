<script>
  import { state } from '../stores/appState.svelte.js';
</script>

{#if state.quickViewProduct}
  <div class="modal-overlay">
    <div 
      class="modal-backdrop" 
      onclick={() => state.closeQuickView()}
      role="presentation"
    ></div>

    <div class="modal-card animate-fade-in">
      <!-- Close Button -->
      <button
        onclick={() => state.closeQuickView()}
        class="modal-close-btn"
      >
        ✕
      </button>

      <!-- Left Gallery -->
      <div class="modal-img-col">
        <img 
          src={state.quickViewProduct.image} 
          alt={state.quickViewProduct.title}
          class="modal-img"
        />
        <div class="edition-pill">
          {state.quickViewProduct.edition}
        </div>
      </div>

      <!-- Right Details -->
      <div class="modal-details-col">
        <span class="pill-tag modal-tag">
          {state.quickViewProduct.category} • {state.quickViewProduct.origin}
        </span>

        <h2 class="modal-title serif">
          {state.quickViewProduct.title}
        </h2>

        <div class="modal-price">
          {state.formatPrice(state.quickViewProduct.price)}
        </div>

        <p class="modal-description">
          {state.quickViewProduct.description}
        </p>

        <!-- Spec Table -->
        <div class="specs-table">
          <div class="spec-row">
            <span class="spec-label">Material</span>
            <span class="spec-val">{state.quickViewProduct.material}</span>
          </div>
          <div class="spec-row">
            <span class="spec-label">Dimensions</span>
            <span class="spec-val">{state.quickViewProduct.dimensions}</span>
          </div>
          <div class="spec-row">
            <span class="spec-label">Atelier Stock</span>
            <span class="spec-val stock-highlight">{state.quickViewProduct.stock} units remaining</span>
          </div>
        </div>

        <!-- Variant Swatches -->
        <div class="variants-group">
          <div class="variant-header">
            Select Finish: <span class="selected-name">{state.quickViewSelectedVariant?.name}</span>
          </div>
          <div class="variant-chips">
            {#each state.quickViewProduct.variants as v}
              <button
                onclick={() => state.quickViewSelectedVariant = v}
                disabled={!v.inStock}
                class="variant-chip {state.quickViewSelectedVariant?.name === v.name ? 'selected' : ''}"
                style="opacity: {v.inStock ? 1 : 0.4};"
              >
                <span class="chip-dot" style="background-color: {v.color};"></span>
                <span class="chip-text">{v.name}</span>
              </button>
            {/each}
          </div>
        </div>

        <!-- Add to Bag -->
        <button
          onclick={() => {
            state.addToBag(state.quickViewProduct, state.quickViewSelectedVariant);
            state.closeQuickView();
          }}
          class="modal-add-btn"
        >
          <span>Add to Bag</span>
          <span>•</span>
          <span>{state.formatPrice(state.quickViewProduct.price)}</span>
        </button>
      </div>
    </div>
  </div>
{/if}

<style>
  .modal-overlay {
    position: fixed;
    inset: 0;
    z-index: 90;
    background: rgba(18, 18, 17, 0.6);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
  }

  .modal-backdrop {
    position: absolute;
    inset: 0;
  }

  .modal-card {
    width: 100%;
    max-width: 860px;
    background: var(--surface);
    border-radius: var(--radius-md);
    border: 1px solid var(--border-hairline);
    box-shadow: var(--shadow-modal);
    display: grid;
    grid-template-columns: 1fr 1fr;
    overflow: hidden;
    position: relative;
    z-index: 10;
  }

  .modal-close-btn {
    position: absolute;
    top: 16px;
    right: 16px;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--surface-subtle);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
    transition: background 0.2s ease;
  }

  .modal-close-btn:hover {
    background: var(--surface-chamois);
  }

  .modal-img-col {
    background: var(--surface-subtle);
    position: relative;
  }

  .modal-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .edition-pill {
    position: absolute;
    bottom: 16px;
    left: 16px;
    background: rgba(255, 255, 255, 0.9);
    padding: 4px 10px;
    border-radius: var(--radius-pill);
    font-size: 11px;
    font-weight: 600;
    color: #181716;
  }

  .modal-details-col {
    padding: 36px;
    display: flex;
    flex-direction: column;
  }

  .modal-tag {
    align-self: flex-start;
    margin-bottom: 12px;
  }

  .modal-title {
    font-size: 28px;
    line-height: 1.2;
    margin-bottom: 6px;
  }

  .modal-price {
    font-size: 22px;
    font-weight: 600;
    font-family: var(--font-mono);
    color: var(--accent);
    margin-bottom: 16px;
  }

  .modal-description {
    font-size: 14px;
    color: var(--ink-secondary);
    line-height: 1.6;
    margin-bottom: 20px;
  }

  .specs-table {
    border-top: 1px solid var(--border-hairline);
    border-bottom: 1px solid var(--border-hairline);
    padding: 12px 0;
    margin-bottom: 20px;
    font-size: 12px;
  }

  .spec-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 6px;
  }

  .spec-row:last-child {
    margin-bottom: 0;
  }

  .spec-label {
    color: var(--ink-muted);
  }

  .spec-val {
    font-weight: 500;
  }

  .stock-highlight {
    color: var(--sage-accent);
    font-weight: 600;
  }

  .variants-group {
    margin-bottom: 24px;
  }

  .variant-header {
    font-size: 12px;
    font-weight: 600;
    margin-bottom: 8px;
  }

  .selected-name {
    color: var(--ink-secondary);
    font-weight: 400;
  }

  .variant-chips {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .variant-chip {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 14px;
    border-radius: var(--radius-pill);
    border: 1.5px solid var(--border-hairline);
    background: transparent;
    transition: all 0.2s ease;
  }

  .variant-chip.selected {
    border-color: var(--ink);
    background: var(--surface-subtle);
  }

  .chip-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }

  .chip-text {
    font-size: 12px;
    font-weight: 500;
  }

  .modal-add-btn {
    margin-top: auto;
    padding: 16px;
    background: var(--ink);
    color: var(--ground);
    border-radius: var(--radius-pill);
    font-weight: 600;
    font-size: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition: opacity 0.2s ease;
  }

  .modal-add-btn:hover {
    opacity: 0.92;
  }

  @media (max-width: 768px) {
    .modal-card {
      grid-template-columns: 1fr;
      max-height: 90vh;
      overflow-y: auto;
    }
    .modal-img-col {
      height: 240px;
    }
    .modal-details-col {
      padding: 24px;
    }
  }
</style>
