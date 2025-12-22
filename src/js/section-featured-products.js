/**
 * Featured Products Section Logic
 * * This script handles AJAX "Add to Cart" functionality and
 * dynamically updates the section content using Shopify's Section Rendering API.
 * This ensures that products already in the cart are hidden without a page reload.
 */

document.addEventListener('DOMContentLoaded', () => {
  const sectionContainer = document.querySelector('.section-featured-products');

  // Early return if section is not present on the current page
  if (!sectionContainer) return;

  /**
   * We use event delegation on the section container to handle form submissions.
   * This is more performant and ensures logic works even after the section is re-rendered.
   */
  sectionContainer.addEventListener('submit', async (event) => {
    const form = event.target.closest('form[action*="/cart/add"]');
    if (!form) return;

    event.preventDefault();

    const submitButton = form.querySelector('[type="submit"]');
    const sectionId = sectionContainer.dataset.sectionId;

    try {
      // Indicate loading state
      if (submitButton) submitButton.disabled = true;

      // 1. Add product to cart via Shopify AJAX API
      const addToCartResponse = await fetch(`${window.Shopify.routes.root}cart/add.js`, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (!addToCartResponse.ok) throw new Error('Failed to add item to cart');

      // 2. Trigger Dawn's Cart Drawer update
      // We dispatch the standard event that Dawn components (like cart-drawer) listen to
      document.dispatchEvent(
        new CustomEvent('cart:updated', {
          bubbles: true,
          detail: {
            response: await addToCartResponse.clone().json(),
          },
        })
      );

      // Open the drawer if the Dawn-specific component exists
      const cartDrawer = document.querySelector('cart-drawer');
      if (cartDrawer) {
        cartDrawer.classList.remove('is-empty');
        cartDrawer.open();
      }

      // 3. Update the section using Section Rendering API
      // We fetch the same page with the ?section_id= parameter to get the fresh Liquid-rendered HTML
      const sectionUpdateUrl = `${window.location.pathname}?section_id=${sectionId}`;
      const response = await fetch(sectionUpdateUrl);
      const htmlText = await response.text();

      // Parse the returned HTML and replace the inner content of the grid
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlText, 'text/html');
      const newSectionContent = doc.querySelector('.section-featured-products');

      if (newSectionContent && sectionContainer) {
        // We replace the innerHTML to preserve the main container and its bindings
        sectionContainer.innerHTML = newSectionContent.innerHTML;
      }
    } catch (error) {
      console.error('Featured Products Error:', error);
    } finally {
      // Re-enable button if it still exists after re-render (fallback)
      if (submitButton) submitButton.disabled = false;
    }
  });
});
