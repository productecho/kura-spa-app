<script>
  import { state } from '../stores/appState.svelte.js';

  const categories = ['All', 'Ceramics', 'Objects', 'Rituals', 'Textiles'];
</script>

<section id="curation" class="catalog-section">
  <div class="container">
    
    <!-- Catalog Header & Filter Bar -->
    <div class="catalog-header">
      <div>
        <span class="pill-tag section-tag">Curated Inventory</span>
        <h2 class="section-heading serif">
          Functional objects for daily ritual
        </h2>
      </div>

      <!-- Filter Tabs -->
      <div class="filter-tabs">
        {#each categories as cat}
          <button
            onclick={() => state.activeCategory = cat}
            class="filter-tab {state.activeCategory === cat ? 'active' : ''}"
          >
            {cat}
          </button>
        {/each}
      </div>
    </div>

    <!-- Product Grid -->
    <div class="products-grid">
      {#each state.filteredProducts as product (product.id)}
        <article class="product-card">
          <!-- Thumbnail Frame -->
          <div 
            class="img-zoom-box product-img-box"
            onclick={() => state.openQuickView(product)}
            role="button"
            tabindex="0"
            onkeydown={(e) => { if (e.key === 'Enter') state.openQuickView(product); }}
          >
            <img src={product.image} alt={product.title} />
            
            <div class="product-tag-pill">
              {product.tag}
            </div>

            <div class="inspect-pill">
              Inspect Detail
            </div>
          </div>

          <!-- Metadata & Details -->
          <div class="product-info">
            <div class="info-top">
              <span class="category-origin">
                {product.category} • {product.origin}
              </span>
              <span class="product-price">
                {state.formatPrice(product.price)}
              </span>
            </div>

            <button 
              type="button"
              class="product-title-btn"
              onclick={() => state.openQuickView(product)}
            >
              <h3 class="product-title serif">
                {product.title}
              </h3>
            </button>

            <p class="product-subtitle">
              {product.subtitle}
            </p>

            <!-- Swatches -->
            <div class="variants-row">
              <span class="swatch-label">Finish:</span>
              {#each product.variants as v}
                <span 
                  class="swatch-dot"
                  style="background-color: {v.color}; opacity: {v.inStock ? 1 : 0.35};"
                  title="{v.name} {!v.inStock ? '(Sold out)' : ''}"
                ></span>
              {/each}
            </div>

            <!-- Quick Add Action -->
            <button
              onclick={() => state.addToBag(product)}
              class="add-bag-btn"
            >
              <span>Add to Bag</span>
              <span>•</span>
              <span>{state.formatPrice(product.price)}</span>
            </button>
          </div>
        </article>
      {/each}
    </div>

  </div>
</section>

<style>
  .catalog-section {
    padding: 80px 0 100px;
  }

  .catalog-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-bottom: 40px;
    flex-wrap: wrap;
    gap: 20px;
  }

  .section-tag {
    margin-bottom: 12px;
  }

  .section-heading {
    font-size: 36px;
    letter-spacing: -0.02em;
    color: var(--ink);
  }

  .filter-tabs {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--surface);
    padding: 4px;
    border-radius: var(--radius-pill);
    border: 1px solid var(--border-hairline);
  }

  .filter-tab {
    padding: 8px 18px;
    border-radius: var(--radius-pill);
    font-size: 13px;
    font-weight: 500;
    color: var(--ink-secondary);
    transition: all 0.2s ease;
  }

  .filter-tab.active {
    background: var(--ink);
    color: var(--ground);
  }

  .filter-tab:hover:not(.active) {
    color: var(--ink);
  }

  .products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 32px;
  }

  .product-card {
    background: var(--surface);
    border-radius: var(--radius-md);
    border: 1px solid var(--border-hairline);
    padding: 16px;
    display: flex;
    flex-direction: column;
    transition: box-shadow 0.3s ease, border-color 0.3s ease, transform 0.2s ease;
  }

  .product-card:hover {
    border-color: var(--border-strong);
    box-shadow: var(--shadow-elevated);
    transform: translateY(-2px);
  }

  .product-img-box {
    height: 320px;
    border-radius: var(--radius-sm);
    position: relative;
    cursor: pointer;
  }

  .product-tag-pill {
    position: absolute;
    top: 12px;
    left: 12px;
    background: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(8px);
    padding: 4px 10px;
    border-radius: var(--radius-pill);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: #181716;
    border: 1px solid rgba(0, 0, 0, 0.05);
  }

  .inspect-pill {
    position: absolute;
    bottom: 12px;
    right: 12px;
    background: rgba(0, 0, 0, 0.75);
    color: #fff;
    padding: 6px 12px;
    border-radius: var(--radius-pill);
    font-size: 11px;
    font-weight: 500;
    backdrop-filter: blur(4px);
    opacity: 0.85;
    transition: opacity 0.2s ease;
  }

  .product-img-box:hover .inspect-pill {
    opacity: 1;
  }

  .product-info {
    padding: 20px 4px 8px;
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .info-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 6px;
  }

  .category-origin {
    font-size: 12px;
    color: var(--ink-muted);
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  .product-price {
    font-size: 17px;
    font-weight: 600;
    font-family: var(--font-mono);
  }

  .product-title-btn {
    text-align: left;
    padding: 0;
    margin-bottom: 6px;
    color: inherit;
  }

  .product-title {
    font-size: 20px;
    font-weight: 500;
    transition: color 0.2s ease;
  }

  .product-title-btn:hover .product-title {
    color: var(--accent);
  }

  .product-subtitle {
    font-size: 13px;
    color: var(--ink-secondary);
    margin-bottom: 16px;
    line-height: 1.5;
  }

  .variants-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 20px;
    margin-top: auto;
  }

  .swatch-label {
    font-size: 11px;
    color: var(--ink-muted);
  }

  .swatch-dot {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 1px solid var(--border-strong);
    display: inline-block;
  }

  .add-bag-btn {
    width: 100%;
    padding: 12px;
    background: var(--surface-subtle);
    color: var(--ink);
    border: 1px solid var(--border-hairline);
    border-radius: var(--radius-sm);
    font-weight: 600;
    font-size: 13px;
    letter-spacing: 0.02em;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition: all 0.2s ease;
  }

  .add-bag-btn:hover {
    background: var(--ink);
    color: var(--ground);
  }
</style>
