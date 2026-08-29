<script>
  import { state } from '../stores/appState.svelte.js';
</script>

{#if state.toastMessage}
  <div class="toast-card animate-fade-in">
    <span class="toast-dot">●</span>
    <span>{state.toastMessage}</span>
  </div>
{/if}

<style>
  .toast-card {
    position: fixed;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--ink);
    color: var(--ground);
    padding: 12px 24px;
    border-radius: var(--radius-pill);
    font-size: 13px;
    font-weight: 500;
    box-shadow: var(--shadow-modal);
    z-index: 120;
    display: flex;
    align-items: center;
    gap: 10px;
    pointer-events: none;
  }

  .toast-dot {
    color: var(--accent);
  }
</style>
