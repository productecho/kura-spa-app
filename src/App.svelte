<script>
  import { state } from './stores/appState.svelte.js';
  import Header from './components/Header.svelte';
  import Hero from './components/Hero.svelte';
  import Catalog from './components/Catalog.svelte';
  import CraftManifesto from './components/CraftManifesto.svelte';
  import CheckoutDrawer from './components/CheckoutDrawer.svelte';
  import ProductModal from './components/ProductModal.svelte';
  import TweaksPanel from './components/TweaksPanel.svelte';
  import Toast from './components/Toast.svelte';
  import Footer from './components/Footer.svelte';

  // Synchronize dynamic theme attribute with document root
  $effect(() => {
    if (state.theme === 'noir') {
      document.documentElement.setAttribute('data-theme', 'noir');
    } else if (state.theme === 'olive') {
      document.documentElement.setAttribute('data-theme', 'olive');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  });
</script>

<Header />

<main class="page-content">
  <Hero />
  <Catalog />
  <CraftManifesto />
</main>

<Footer />

<!-- SPA Interactive Overlays -->
<CheckoutDrawer />
<ProductModal />
<TweaksPanel />
<Toast />

<style>
  .page-content {
    flex: 1;
  }
</style>
