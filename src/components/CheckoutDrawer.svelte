<script>
  import { state } from '../stores/appState.svelte.js';

  const shippingMethods = [
    { id: 'standard', name: 'Carbon-Neutral Ground', time: '3–5 Business Days', price: () => state.subtotal >= 150 ? 0 : 9 },
    { id: 'express', name: 'Priority Air Express', time: '1–2 Business Days', price: () => 14 },
    { id: 'courier', name: 'White-Glove Courier & Unpack', time: 'Next Day Morning', price: () => 28 }
  ];
</script>

{#if state.isDrawerOpen}
  <div class="drawer-overlay">
    <!-- Backdrop click to dismiss -->
    <div 
      class="drawer-backdrop"
      onclick={() => {
        if (state.checkoutStep !== 'confirmed') state.isDrawerOpen = false;
      }}
      role="presentation"
    ></div>

    <!-- Slide Drawer Container -->
    <div class="drawer-panel animate-slide-left">
      
      <!-- Drawer Header with Step Navigation -->
      <div class="drawer-header">
        <div>
          <div class="step-breadcrumbs">
            <span class="{state.checkoutStep === 'bag' ? 'active' : ''}">01 Bag</span>
            <span class="sep">›</span>
            <span class="{state.checkoutStep === 'shipping' ? 'active' : ''}">02 Details</span>
            <span class="sep">›</span>
            <span class="{state.checkoutStep === 'payment' ? 'active' : ''}">03 Instant Pay</span>
            <span class="sep">›</span>
            <span class="{state.checkoutStep === 'confirmed' ? 'confirmed' : ''}">04 Finish</span>
          </div>

          <div class="drawer-title serif">
            {#if state.checkoutStep === 'bag'}Your Studio Bag{/if}
            {#if state.checkoutStep === 'shipping'}Express Delivery Details{/if}
            {#if state.checkoutStep === 'payment'}Review & Authorize{/if}
            {#if state.checkoutStep === 'confirmed'}Order Confirmed{/if}
          </div>
        </div>

        <button 
          onclick={() => state.isDrawerOpen = false}
          class="close-btn"
          title="Close drawer"
        >
          ✕
        </button>
      </div>

      <!-- STEP 1: BAG REVIEW -->
      {#if state.checkoutStep === 'bag'}
        <div class="step-container">
          {#if state.cart.length === 0}
            <div class="empty-bag-state">
              <div class="empty-icon">▢</div>
              <div class="empty-title serif">Your bag is empty</div>
              <p class="empty-sub">
                Explore our collection of hand-crafted ceramic vessels, brass objects, and textiles.
              </p>
              <button
                onclick={() => state.isDrawerOpen = false}
                class="empty-browse-btn"
              >
                Browse Objects
              </button>
            </div>
          {:else}
            <!-- Scrollable List -->
            <div class="bag-items-scroll">
              <div class="bag-items-list">
                {#each state.cart as item, idx (`${item.product.id}-${item.variant.name}`)}
                  <div class="bag-item">
                    <img 
                      src={item.product.image} 
                      alt={item.product.title}
                      class="bag-item-img"
                    />

                    <div class="bag-item-content">
                      <div class="item-head">
                        <div>
                          <div class="item-cat">{item.product.category}</div>
                          <h4 class="item-name serif">{item.product.title}</h4>
                          <div class="item-finish">
                            Finish: <span class="finish-val">{item.variant.name}</span>
                          </div>
                        </div>

                        <div class="item-price">
                          {state.formatPrice(item.product.price * item.quantity)}
                        </div>
                      </div>

                      <div class="item-actions">
                        <!-- Quantity Stepper -->
                        <div class="qty-stepper">
                          <button 
                            onclick={() => state.updateQuantity(idx, -1)}
                            class="qty-btn"
                          >−</button>
                          <span class="qty-val">{item.quantity}</span>
                          <button 
                            onclick={() => state.updateQuantity(idx, 1)}
                            class="qty-btn"
                          >+</button>
                        </div>

                        <button 
                          onclick={() => state.removeItem(idx)}
                          class="remove-btn"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                {/each}
              </div>

              <!-- Free Shipping Milestone Progress -->
              <div class="shipping-milestone-card">
                <div class="milestone-text">
                  <span>{state.subtotal >= 150 ? '🎉 You unlocked Complimentary Express Courier' : `Add ${state.formatPrice(150 - state.subtotal)} more for Free Express Shipping`}</span>
                  <span class="milestone-pct">{Math.min(100, Math.round((state.subtotal / 150) * 100))}%</span>
                </div>
                <div class="milestone-track">
                  <div 
                    class="milestone-fill"
                    style="width: {Math.min(100, (state.subtotal / 150) * 100)}%; background: {state.subtotal >= 150 ? 'var(--sage-accent)' : 'var(--accent)'};"
                  ></div>
                </div>
              </div>
            </div>

            <!-- Bag Sticky Footer -->
            <div class="drawer-footer">
              <div class="footer-summary-row">
                <div>
                  <div class="footer-sub-label">Subtotal ({state.totalItemsCount} items)</div>
                  <div class="footer-total-price">{state.formatPrice(state.subtotal)}</div>
                </div>
                <div class="footer-note">Taxes & shipping calculated next</div>
              </div>

              <button
                onclick={() => state.proceedToShipping()}
                class="primary-action-btn"
              >
                <span>Proceed to Express Checkout</span>
                <span>→</span>
              </button>
            </div>
          {/if}
        </div>
      {/if}

      <!-- STEP 2: SHIPPING & ADDRESS -->
      {#if state.checkoutStep === 'shipping'}
        <div class="step-container">
          <div class="form-scroll-area">
            <!-- Demo autofill badge -->
            <div class="autofill-banner">
              <div>
                <div class="autofill-title">Demo One-Touch Profile</div>
                <div class="autofill-desc">Pre-filled with authenticated studio address</div>
              </div>
              <span class="pill-tag autofill-badge">Active</span>
            </div>

            <div class="form-fields">
              <div>
                <label class="form-label" for="email">
                  Email for Order Receipt & Live Tracking
                </label>
                <input 
                  id="email"
                  type="email" 
                  bind:value={state.customerInfo.email}
                  class="custom-input"
                />
              </div>

              <div class="form-row-2">
                <div>
                  <label class="form-label" for="fname">First Name</label>
                  <input 
                    id="fname"
                    type="text" 
                    bind:value={state.customerInfo.firstName}
                    class="custom-input"
                  />
                </div>
                <div>
                  <label class="form-label" for="lname">Last Name</label>
                  <input 
                    id="lname"
                    type="text" 
                    bind:value={state.customerInfo.lastName}
                    class="custom-input"
                  />
                </div>
              </div>

              <div>
                <label class="form-label" for="address">Street Address</label>
                <input 
                  id="address"
                  type="text" 
                  bind:value={state.customerInfo.address}
                  class="custom-input"
                />
              </div>

              <div class="form-row-3">
                <div>
                  <label class="form-label" for="city">City</label>
                  <input 
                    id="city"
                    type="text" 
                    bind:value={state.customerInfo.city}
                    class="custom-input"
                  />
                </div>
                <div>
                  <label class="form-label" for="state">State</label>
                  <input 
                    id="state"
                    type="text" 
                    bind:value={state.customerInfo.state}
                    class="custom-input"
                  />
                </div>
                <div>
                  <label class="form-label" for="zip">ZIP</label>
                  <input 
                    id="zip"
                    type="text" 
                    bind:value={state.customerInfo.zip}
                    class="custom-input"
                  />
                </div>
              </div>

              <!-- Delivery Method Selection -->
              <div class="shipping-selector-group">
                <div class="form-label">Dispatch Method</div>
                <div class="shipping-options">
                  {#each shippingMethods as method}
                    <label class="shipping-option {state.customerInfo.shippingSpeed === method.id ? 'selected' : ''}">
                      <div class="shipping-option-left">
                        <input 
                          type="radio" 
                          name="shipping_speed"
                          checked={state.customerInfo.shippingSpeed === method.id}
                          onchange={() => state.customerInfo.shippingSpeed = method.id}
                        />
                        <div>
                          <div class="method-name">{method.name}</div>
                          <div class="method-time">{method.time}</div>
                        </div>
                      </div>
                      <div class="method-price">
                        {method.price() === 0 ? 'FREE' : state.formatPrice(method.price())}
                      </div>
                    </label>
                  {/each}
                </div>
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div class="drawer-footer-row">
            <button
              onclick={() => state.checkoutStep = 'bag'}
              class="back-btn"
            >
              Back to Bag
            </button>
            <button
              onclick={() => state.proceedToPayment()}
              class="primary-action-btn flex-1"
            >
              <span>Continue to Payment</span>
              <span>→</span>
            </button>
          </div>
        </div>
      {/if}

      <!-- STEP 3: PAYMENT & REVIEW -->
      {#if state.checkoutStep === 'payment'}
        <div class="step-container">
          <div class="form-scroll-area">
            
            <!-- Order Breakdown Ledger -->
            <div class="summary-ledger-card">
              <div class="ledger-heading">Order Summary</div>
              <div class="ledger-row">
                <span>Subtotal ({state.totalItemsCount} items)</span>
                <span class="mono-val">{state.formatPrice(state.subtotal)}</span>
              </div>
              <div class="ledger-row">
                <span>Shipping ({state.customerInfo.shippingSpeed})</span>
                <span class="mono-val">{state.shippingCost === 0 ? 'FREE' : state.formatPrice(state.shippingCost)}</span>
              </div>
              <div class="ledger-row">
                <span>Estimated Tax (8.25%)</span>
                <span class="mono-val">{state.formatPrice(state.estimatedTax)}</span>
              </div>
              <div class="ledger-grand-total">
                <span>Grand Total</span>
                <span class="grand-price">{state.formatPrice(state.grandTotal)}</span>
              </div>
            </div>

            <!-- Payment Methods -->
            <div class="payment-methods-block">
              <div class="ledger-heading">Payment Method</div>

              <!-- Apple Pay Method -->
              <div 
                class="pay-method-card {state.customerInfo.paymentMethod === 'apple_pay' ? 'selected' : ''}"
                onclick={() => state.customerInfo.paymentMethod = 'apple_pay'}
                role="button"
                tabindex="0"
                onkeydown={(e) => { if (e.key === 'Enter') state.customerInfo.paymentMethod = 'apple_pay'; }}
              >
                <div class="pay-method-left">
                  <span class="apple-pay-badge">Pay</span>
                  <div>
                    <div class="method-name">Apple Pay Express</div>
                    <div class="method-time">Touch ID / Face ID Authentication</div>
                  </div>
                </div>
                <span class="radio-indicator {state.customerInfo.paymentMethod === 'apple_pay' ? 'checked' : ''}"></span>
              </div>

              <!-- Credit Card Method -->
              <div 
                class="pay-method-card {state.customerInfo.paymentMethod === 'card' ? 'selected' : ''}"
                onclick={() => state.customerInfo.paymentMethod = 'card'}
                role="button"
                tabindex="0"
                onkeydown={(e) => { if (e.key === 'Enter') state.customerInfo.paymentMethod = 'card'; }}
              >
                <div class="pay-method-header-row">
                  <div class="pay-method-left">
                    <span class="card-icon">💳</span>
                    <div>
                      <div class="method-name">Credit or Debit Card</div>
                      <div class="method-time">Encrypted 256-bit TLS Gateway</div>
                    </div>
                  </div>
                  <span class="radio-indicator {state.customerInfo.paymentMethod === 'card' ? 'checked' : ''}"></span>
                </div>

                {#if state.customerInfo.paymentMethod === 'card'}
                  <div class="card-inputs-subform">
                    <div>
                      <label class="card-sublabel" for="card_num">Card Number</label>
                      <input id="card_num" type="text" value={state.customerInfo.cardNumber} readonly class="custom-input small-input" />
                    </div>
                    <div class="form-row-2">
                      <div>
                        <label class="card-sublabel" for="card_exp">Expires</label>
                        <input id="card_exp" type="text" value={state.customerInfo.cardExp} readonly class="custom-input small-input" />
                      </div>
                      <div>
                        <label class="card-sublabel" for="card_cvc">Security CVC</label>
                        <input id="card_cvc" type="text" value={state.customerInfo.cardCvc} readonly class="custom-input small-input" />
                      </div>
                    </div>
                  </div>
                {/if}
              </div>
            </div>

            <!-- Recipient Snapshot -->
            <div class="recipient-snapshot-card">
              <div class="snapshot-title">Dispatching to:</div>
              <div>{state.customerInfo.firstName} {state.customerInfo.lastName}</div>
              <div>{state.customerInfo.address}, {state.customerInfo.city}, {state.customerInfo.state} {state.customerInfo.zip}</div>
            </div>

          </div>

          <!-- Payment Submit Footer -->
          <div class="drawer-footer-col">
            <button
              onclick={() => state.confirmPayment()}
              disabled={state.isProcessingOrder}
              class="pay-submit-btn {state.customerInfo.paymentMethod === 'apple_pay' ? 'apple-pay-style' : 'accent-style'}"
            >
              {#if state.isProcessingOrder}
                <span>Verifying & Encrypting Payment...</span>
              {:else}
                <span>{state.customerInfo.paymentMethod === 'apple_pay' ? ' Pay' : 'Authorize & Pay'}</span>
                <span>•</span>
                <span>{state.formatPrice(state.grandTotal)}</span>
              {/if}
            </button>

            <button
              onclick={() => state.checkoutStep = 'shipping'}
              class="edit-address-btn"
            >
              Edit shipping address
            </button>
          </div>
        </div>
      {/if}

      <!-- STEP 4: ORDER CONFIRMED -->
      {#if state.checkoutStep === 'confirmed'}
        <div class="step-container confirmed-padding animate-fade-in">
          <div class="check-circle-icon">✓</div>

          <span class="pill-tag confirmed-tag">
            Payment Confirmed & Verified
          </span>

          <h3 class="confirmed-headline serif">
            Thank you, {state.customerInfo.firstName}.
          </h3>

          <p class="confirmed-body">
            Your order <strong class="order-id">{state.orderId}</strong> has been allocated in our Kyoto & Brooklyn ateliers. An interactive dispatch invoice has been routed to <strong>{state.customerInfo.email}</strong>.
          </p>

          <!-- Studio Dispatch Tracker -->
          <div class="tracker-card">
            <div class="tracker-heading">Studio Dispatch Tracker</div>

            <div class="timeline-nodes">
              <div class="timeline-row">
                <span class="node-dot active"></span>
                <div class="node-name active">Order Received & Authenticated</div>
                <div class="node-time">Just now</div>
              </div>
              <div class="timeline-row">
                <span class="node-dot"></span>
                <div class="node-name">Master Craft Inspection & Boxing</div>
                <div class="node-time">Est. Tomorrow 09:00</div>
              </div>
              <div class="timeline-row">
                <span class="node-dot"></span>
                <div class="node-name">Express Air Transit & Delivery</div>
                <div class="node-time">2 Business Days</div>
              </div>
            </div>
          </div>

          <button
            onclick={() => state.resetCheckout()}
            class="primary-action-btn return-btn"
          >
            Return to Studio Catalog
          </button>
        </div>
      {/if}

    </div>
  </div>
{/if}

<style>
  .drawer-overlay {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: flex;
    justify-content: flex-end;
    background: rgba(18, 18, 17, 0.45);
    backdrop-filter: blur(6px);
  }

  .drawer-backdrop {
    flex: 1;
  }

  .drawer-panel {
    width: 100%;
    max-width: 540px;
    background: var(--ground);
    height: 100vh;
    box-shadow: var(--shadow-modal);
    display: flex;
    flex-direction: column;
    position: relative;
    border-left: 1px solid var(--border-hairline);
  }

  .drawer-header {
    padding: 20px 28px;
    border-bottom: 1px solid var(--border-hairline);
    background: var(--surface);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .step-breadcrumbs {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--ink-muted);
  }

  .step-breadcrumbs .active {
    color: var(--accent);
  }

  .step-breadcrumbs .confirmed {
    color: var(--sage-accent);
  }

  .sep {
    color: var(--ink-faint);
  }

  .drawer-title {
    font-size: 20px;
    margin-top: 2px;
    font-weight: 500;
  }

  .close-btn {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--surface-subtle);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    color: var(--ink-secondary);
    transition: background 0.2s ease;
  }

  .close-btn:hover {
    background: var(--surface-chamois);
  }

  .step-container {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .empty-bag-state {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px;
    text-align: center;
  }

  .empty-icon {
    font-size: 36px;
    margin-bottom: 16px;
    opacity: 0.4;
  }

  .empty-title {
    font-size: 22px;
    margin-bottom: 8px;
  }

  .empty-sub {
    font-size: 14px;
    color: var(--ink-secondary);
    max-width: 280px;
    margin-bottom: 24px;
  }

  .empty-browse-btn {
    padding: 10px 20px;
    background: var(--ink);
    color: var(--ground);
    border-radius: var(--radius-pill);
    font-weight: 600;
    font-size: 13px;
  }

  .bag-items-scroll {
    flex: 1;
    overflow-y: auto;
    padding: 24px 28px;
  }

  .bag-items-list {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .bag-item {
    display: flex;
    gap: 16px;
    padding-bottom: 20px;
    border-bottom: 1px solid var(--border-hairline);
  }

  .bag-item-img {
    width: 84px;
    height: 84px;
    object-fit: cover;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border-hairline);
  }

  .bag-item-content {
    flex: 1;
  }

  .item-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }

  .item-cat {
    font-size: 11px;
    text-transform: uppercase;
    color: var(--ink-muted);
    letter-spacing: 0.06em;
  }

  .item-name {
    font-size: 16px;
    font-weight: 500;
  }

  .item-finish {
    font-size: 12px;
    color: var(--ink-secondary);
    margin-top: 2px;
  }

  .finish-val {
    font-weight: 500;
  }

  .item-price {
    font-family: var(--font-mono);
    font-weight: 600;
    font-size: 15px;
  }

  .item-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 14px;
  }

  .qty-stepper {
    display: inline-flex;
    align-items: center;
    border: 1px solid var(--border-hairline);
    border-radius: var(--radius-pill);
    background: var(--surface);
  }

  .qty-btn {
    padding: 4px 10px;
    font-size: 13px;
    color: var(--ink);
  }

  .qty-val {
    font-size: 12px;
    font-weight: 600;
    min-width: 20px;
    text-align: center;
  }

  .remove-btn {
    font-size: 12px;
    color: var(--ink-muted);
    text-decoration: underline;
  }

  .shipping-milestone-card {
    margin-top: 24px;
    background: var(--surface);
    border: 1px solid var(--border-hairline);
    border-radius: var(--radius-sm);
    padding: 16px;
  }

  .milestone-text {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    margin-bottom: 8px;
  }

  .milestone-pct {
    font-weight: 600;
  }

  .milestone-track {
    width: 100%;
    height: 5px;
    background: var(--surface-subtle);
    border-radius: 999px;
    overflow: hidden;
  }

  .milestone-fill {
    height: 100%;
    transition: width 0.3s ease;
  }

  .drawer-footer {
    padding: 20px 28px;
    background: var(--surface);
    border-top: 1px solid var(--border-hairline);
  }

  .footer-summary-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
  }

  .footer-sub-label {
    font-size: 12px;
    color: var(--ink-muted);
  }

  .footer-total-price {
    font-size: 20px;
    font-weight: 600;
    font-family: var(--font-mono);
  }

  .footer-note {
    font-size: 11px;
    color: var(--ink-muted);
    text-align: right;
  }

  .primary-action-btn {
    width: 100%;
    padding: 16px;
    background: var(--ink);
    color: var(--ground);
    border-radius: var(--radius-pill);
    font-weight: 600;
    font-size: 14px;
    letter-spacing: 0.04em;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    transition: opacity 0.2s ease, transform 0.2s ease;
  }

  .primary-action-btn:hover {
    opacity: 0.92;
    transform: translateY(-1px);
  }

  .form-scroll-area {
    flex: 1;
    overflow-y: auto;
    padding: 24px 28px;
  }

  .autofill-banner {
    background: var(--accent-soft);
    border: 1px solid var(--accent);
    border-radius: var(--radius-sm);
    padding: 12px 16px;
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .autofill-title {
    font-size: 12px;
    font-weight: 600;
    color: var(--ink);
  }

  .autofill-desc {
    font-size: 11px;
    color: var(--ink-secondary);
  }

  .autofill-badge {
    background: var(--surface);
    font-size: 10px;
  }

  .form-fields {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .form-label {
    display: block;
    font-size: 12px;
    font-weight: 600;
    margin-bottom: 6px;
    color: var(--ink-secondary);
  }

  .form-row-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .form-row-3 {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    gap: 12px;
  }

  .shipping-selector-group {
    margin-top: 12px;
  }

  .shipping-options {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .shipping-option {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 14px;
    border-radius: var(--radius-sm);
    background: transparent;
    border: 1px solid var(--border-hairline);
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .shipping-option.selected {
    background: var(--surface);
    border-color: var(--ink);
  }

  .shipping-option-left {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .method-name {
    font-size: 13px;
    font-weight: 600;
  }

  .method-time {
    font-size: 11px;
    color: var(--ink-muted);
  }

  .method-price {
    font-weight: 600;
    font-size: 13px;
    font-family: var(--font-mono);
  }

  .drawer-footer-row {
    padding: 20px 28px;
    background: var(--surface);
    border-top: 1px solid var(--border-hairline);
    display: flex;
    gap: 12px;
  }

  .back-btn {
    padding: 14px 20px;
    border-radius: var(--radius-pill);
    border: 1px solid var(--border-hairline);
    font-size: 13px;
    font-weight: 500;
  }

  .flex-1 {
    flex: 1;
  }

  .summary-ledger-card {
    background: var(--surface);
    border: 1px solid var(--border-hairline);
    border-radius: var(--radius-sm);
    padding: 16px;
    margin-bottom: 24px;
  }

  .ledger-heading {
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--ink-muted);
    margin-bottom: 12px;
  }

  .ledger-row {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    margin-bottom: 6px;
  }

  .mono-val {
    font-family: var(--font-mono);
  }

  .ledger-grand-total {
    display: flex;
    justify-content: space-between;
    font-size: 17px;
    font-weight: 700;
    padding-top: 12px;
    border-top: 1px solid var(--border-hairline);
  }

  .grand-price {
    font-family: var(--font-mono);
    color: var(--accent);
  }

  .payment-methods-block {
    margin-bottom: 20px;
  }

  .pay-method-card {
    padding: 16px;
    border-radius: var(--radius-sm);
    background: transparent;
    border: 2px solid var(--border-hairline);
    cursor: pointer;
    margin-bottom: 12px;
    transition: all 0.2s ease;
  }

  .pay-method-card.selected {
    background: var(--surface);
    border-color: var(--ink);
  }

  .pay-method-left {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .apple-pay-badge {
    font-size: 18px;
  }

  .card-icon {
    font-size: 16px;
  }

  .radio-indicator {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    border: 2px solid var(--ink);
    display: inline-block;
  }

  .radio-indicator.checked {
    background: var(--ink);
  }

  .pay-method-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .card-inputs-subform {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding-top: 12px;
    margin-top: 12px;
    border-top: 1px solid var(--border-hairline);
  }

  .card-sublabel {
    font-size: 11px;
    color: var(--ink-muted);
  }

  .small-input {
    padding: 8px 12px;
  }

  .recipient-snapshot-card {
    font-size: 12px;
    color: var(--ink-secondary);
    background: var(--surface-subtle);
    padding: 12px;
    border-radius: var(--radius-sm);
  }

  .snapshot-title {
    font-weight: 600;
    color: var(--ink);
    margin-bottom: 2px;
  }

  .drawer-footer-col {
    padding: 20px 28px;
    background: var(--surface);
    border-top: 1px solid var(--border-hairline);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .pay-submit-btn {
    width: 100%;
    padding: 16px;
    border-radius: var(--radius-pill);
    font-weight: 600;
    font-size: 15px;
    letter-spacing: 0.02em;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    box-shadow: var(--shadow-subtle);
    color: #FFFFFF;
    transition: opacity 0.2s ease;
  }

  .pay-submit-btn.apple-pay-style {
    background: #000000;
  }

  .pay-submit-btn.accent-style {
    background: var(--accent);
  }

  .edit-address-btn {
    font-size: 12px;
    color: var(--ink-muted);
    text-align: center;
    padding: 4px;
  }

  .confirmed-padding {
    padding: 32px 28px;
    overflow-y: auto;
  }

  .check-circle-icon {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: var(--sage-soft);
    color: var(--sage-accent);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    margin-bottom: 20px;
  }

  .confirmed-tag {
    background: var(--sage-soft);
    color: var(--sage-accent);
    align-self: flex-start;
    margin-bottom: 12px;
  }

  .confirmed-headline {
    font-size: 28px;
    margin-bottom: 8px;
  }

  .confirmed-body {
    font-size: 14px;
    color: var(--ink-secondary);
    line-height: 1.6;
    margin-bottom: 24px;
  }

  .order-id {
    color: var(--ink);
    font-family: var(--font-mono);
  }

  .tracker-card {
    background: var(--surface);
    border: 1px solid var(--border-hairline);
    border-radius: var(--radius-sm);
    padding: 20px;
    margin-bottom: 24px;
  }

  .tracker-heading {
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--ink-muted);
    margin-bottom: 16px;
  }

  .timeline-nodes {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .timeline-row {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  .node-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--border-strong);
  }

  .node-dot.active {
    background: var(--sage-accent);
  }

  .node-name {
    flex: 1;
    font-size: 13px;
    color: var(--ink-secondary);
  }

  .node-name.active {
    font-weight: 600;
    color: var(--ink);
  }

  .node-time {
    font-size: 11px;
    color: var(--ink-muted);
  }

  .return-btn {
    margin-top: auto;
  }
</style>
