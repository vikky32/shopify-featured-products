/* 
  JS for Featured Products section
  Handles Add to Cart via AJAX and hides products already added
*/
document.addEventListener('DOMContentLoaded', () => {
  const forms = document.querySelectorAll('.product-card__form form');

  forms.forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault(); // Prevent default form submission
      const formData = new FormData(form);

      try {
        const response = await fetch('/cart/add.js', {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });
        const data = await response.json();

        // Open Dawn cart drawer popup
        if (window.Shopify?.theme?.CartDrawer?.open) {
          window.Shopify.theme.CartDrawer.open();
        }

        // Remove product card after adding to cart
        const card = form.closest('.product-card');
        if (card) card.remove();
      } catch (error) {
        console.error('Add to cart error:', error);
      }
    });
  });
});
