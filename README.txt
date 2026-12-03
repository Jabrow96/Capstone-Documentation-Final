IMJUSTPRINTING CAPSTONE DRAFT

Open index.html in a browser to explore the three connected pages:
- index.html introduces the shop, shows a product concept, compares starting prices, and explains the service.
- configure.html collects a part idea, filament, color, size, infill, finish, and quantity.
- checkout.html shows an order summary and a payment-choice form.

The shared styles are in styles.css. navigation.js only opens and closes the small-screen menu. The original drawing is assets/part-diagram.svg.

DRAFT LIMITS
- The configured choices appear in the checkout page address, but the order summary is still a fixed example.
- The payment choices are a visual placeholder. No card details are requested, no order is saved.
- Prices are starting estimates, not quotes.

These are areas I will revisit in the final version.

CHECKPOINT TESTS COMPLETED SO FAR
- Opened all three pages, followed the configuration-to-checkout flow, and confirmed the local illustration loads.
- Confirmed invalid size values and an unselected payment choice are blocked by browser form validation.
- Checked all three pages at 320px, 640px, and 1280px; no horizontal page overflow appeared.
- Checked visible keyboard focus, the menu's Escape behavior, and focus returning to its button.
- Checked reduced-motion settings and the navigation's no-enhancement layout.
- Reproduced a mismatch between configured options and the fixed checkout summary. Added a clear warning above the summary and retested with a desk hook, PETG, 90mm length, and quantity 3; the warning now explains the mismatch.

Still needed for final evidence: formal HTML/CSS validation, 200% browser zoom, a JavaScript-off test, published-link checks, and later improvements to the fixed summary, order handling, and estimate.
