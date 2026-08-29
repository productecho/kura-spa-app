import { PRODUCTS_DATA } from '../data/products.js';

class AppState {
  // Theme & Environment
  theme = $state('alabaster'); // 'alabaster' | 'noir' | 'olive'
  currency = $state('USD'); // 'USD' | 'EUR' | 'GBP'
  activeCategory = $state('All');
  bannerDismissed = $state(false);
  tweaksOpen = $state(false);

  // Cart & Drawer State
  cart = $state([
    { product: PRODUCTS_DATA[0], variant: PRODUCTS_DATA[0].variants[0], quantity: 1 }
  ]);
  isDrawerOpen = $state(false);
  checkoutStep = $state('bag'); // 'bag' | 'shipping' | 'payment' | 'confirmed'

  // Quick View Product Modal State
  quickViewProduct = $state(null);
  quickViewSelectedVariant = $state(null);

  // Checkout & Order Execution State
  orderId = $state(null);
  isProcessingOrder = $state(false);
  toastMessage = $state(null);
  toastTimeout = null;

  customerInfo = $state({
    email: 'clara.vance@studio-arch.com',
    firstName: 'Clara',
    lastName: 'Vance',
    address: '742 Evergreen Studio St, Apt 4B',
    city: 'Brooklyn',
    state: 'NY',
    zip: '11201',
    country: 'United States',
    shippingSpeed: 'express', // 'standard' | 'express' | 'courier'
    paymentMethod: 'apple_pay', // 'apple_pay' | 'card'
    cardNumber: '•••• •••• •••• 4242',
    cardExp: '08/28',
    cardCvc: '•••'
  });

  // Currency Computed
  get currencyConfig() {
    switch (this.currency) {
      case 'EUR': return { symbol: '€', rate: 0.92 };
      case 'GBP': return { symbol: '£', rate: 0.79 };
      default: return { symbol: '$', rate: 1.0 };
    }
  }

  formatPrice(amount) {
    const val = Math.round(amount * this.currencyConfig.rate);
    return `${this.currencyConfig.symbol}${val}`;
  }

  // Cart Computed Metrics
  get subtotal() {
    return this.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }

  get totalItemsCount() {
    return this.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  get shippingCost() {
    if (this.subtotal === 0) return 0;
    if (this.customerInfo.shippingSpeed === 'express') return 14;
    if (this.customerInfo.shippingSpeed === 'courier') return 28;
    return this.subtotal >= 150 ? 0 : 9;
  }

  get estimatedTax() {
    return Math.round(this.subtotal * 0.0825);
  }

  get grandTotal() {
    return this.subtotal + this.shippingCost + this.estimatedTax;
  }

  get filteredProducts() {
    if (this.activeCategory === 'All') return PRODUCTS_DATA;
    return PRODUCTS_DATA.filter(p => p.category === this.activeCategory);
  }

  // Actions
  showToast(msg) {
    this.toastMessage = msg;
    if (this.toastTimeout) clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      this.toastMessage = null;
    }, 3200);
  }

  addToBag(product, selectedVariant = null) {
    const variantToUse = selectedVariant || product.variants[0];
    const existingIdx = this.cart.findIndex(
      item => item.product.id === product.id && item.variant.name === variantToUse.name
    );

    if (existingIdx > -1) {
      this.cart[existingIdx].quantity += 1;
    } else {
      this.cart.push({ product, variant: variantToUse, quantity: 1 });
    }

    this.showToast(`Added ${product.title} (${variantToUse.name}) to your Bag`);
    this.isDrawerOpen = true;
  }

  updateQuantity(index, delta) {
    const newQty = this.cart[index].quantity + delta;
    if (newQty <= 0) {
      this.cart.splice(index, 1);
    } else {
      this.cart[index].quantity = newQty;
    }
  }

  removeItem(index) {
    this.cart.splice(index, 1);
  }

  openQuickView(product) {
    this.quickViewProduct = product;
    this.quickViewSelectedVariant = product.variants[0];
  }

  closeQuickView() {
    this.quickViewProduct = null;
    this.quickViewSelectedVariant = null;
  }

  proceedToShipping() {
    this.checkoutStep = 'shipping';
  }

  proceedToPayment() {
    this.checkoutStep = 'payment';
  }

  confirmPayment() {
    this.isProcessingOrder = true;
    setTimeout(() => {
      this.orderId = 'KR-' + Math.floor(100000 + Math.random() * 900000);
      this.isProcessingOrder = false;
      this.checkoutStep = 'confirmed';
    }, 1200);
  }

  resetCheckout() {
    this.cart = [];
    this.checkoutStep = 'bag';
    this.isDrawerOpen = false;
    this.orderId = null;
  }
}

export const state = new AppState();
