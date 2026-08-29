<section id="craft" class="manifesto-section">
  <div class="container">
    <div class="manifesto-grid">
      
      <!-- Studio Imagery -->
      <div class="manifesto-img-col">
        <div class="img-zoom-box manifesto-img-box">
          <img 
            src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1000&q=80" 
            alt="Pottery Studio in Japan"
          />
        </div>
      </div>

      <!-- Editorial Philosophy -->
      <div class="manifesto-copy-col">
        <span class="pill-tag manifesto-tag">Our Studio Standard</span>
        
        <h2 class="manifesto-quote serif">
          "We do not design for the moment of unboxing; we design for the tenth year of use."
        </h2>

        <p class="manifesto-body">
          Each object in the Kura repository originates from generational workshops across Japan and Europe. We eliminate middle distribution layers to provide immediate studio-to-door express fulfillment, preserving craft heritage while enabling effortless modern acquisitions.
        </p>

        <div class="pillars-grid">
          <div class="pillar-card">
            <div class="pillar-title">Zero Synthetic Coatings</div>
            <div class="pillar-desc">Natural oils, raw sandcasts, and organic flax only.</div>
          </div>
          <div class="pillar-card">
            <div class="pillar-title">Carbon-Neutral Transit</div>
            <div class="pillar-desc">Every express shipment offset via verified reforestation.</div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

<style>
  .manifesto-section {
    background: var(--surface-subtle);
    border-top: 1px solid var(--border-hairline);
    border-bottom: 1px solid var(--border-hairline);
    padding: 80px 0;
  }

  .manifesto-grid {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: 40px;
    align-items: center;
  }

  .manifesto-img-col {
    grid-column: span 5;
  }

  .manifesto-img-box {
    border-radius: var(--radius-sm);
    height: 420px;
  }

  .manifesto-copy-col {
    grid-column: span 7;
  }

  .manifesto-tag {
    margin-bottom: 16px;
  }

  .manifesto-quote {
    font-size: 38px;
    line-height: 1.15;
    margin-bottom: 20px;
    color: var(--ink);
  }

  .manifesto-body {
    font-size: 16px;
    color: var(--ink-secondary);
    line-height: 1.7;
    margin-bottom: 28px;
  }

  .pillars-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
  }

  .pillar-card {
    border-left: 2px solid var(--accent);
    padding-left: 16px;
  }

  .pillar-title {
    font-weight: 600;
    font-size: 15px;
  }

  .pillar-desc {
    font-size: 13px;
    color: var(--ink-secondary);
    margin-top: 4px;
  }

  @media (max-width: 960px) {
    .manifesto-img-col {
      grid-column: span 12;
    }
    .manifesto-copy-col {
      grid-column: span 12;
    }
    .manifesto-img-box {
      height: 320px;
    }
    .pillars-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
