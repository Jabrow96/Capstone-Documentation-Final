IMJUSTPRINTING CAPSTONE SITE

Open index.html in a browser to explore the three connected pages:
- index.html introduces the shop, shows a product concept, compares starting prices, and explains the service.
- configure.html collects a part idea, filament, color, size, infill, finish, and quantity.
- checkout.html shows an order summary and a payment-choice form.

The shared styles are in styles.css. navigation.js only opens and closes the small-screen menu. The original drawing is assets/part-diagram.svg.

IMPORTANT INFO
- Configuration choices appear in the checkout page address, but the summary remains a fixed cable-clip example. A warning explains that it is not the visitor's order.
- Payment choices are a demonstration only. The site does not accept card details, send or save an order, or process payment.
- Prices are starting estimates, not quotes. The estimate does not recalculate when print choices change.
- Check that a part and material suit their intended use before relying on a printed part.

The project is a static capstone site.

TESTING NOTES
- Opened all three pages, followed the configuration-to-checkout flow, and confirmed the local illustration loads.
- Previous checks blocked invalid dimensions and an unselected payment option using browser validation.
- Previous checks found no horizontal page overflow at 320px, 640px, and 1280px.
- Previous checks confirmed visible keyboard focus, the menu's Escape behavior, and focus returning to its button.
- Previous checks covered reduced motion and the navigation's no-enhancement layout.
- Retested with a desk hook, PETG, blue, 90mm length, and quantity 3. Those choices appeared in the checkout address; the fixed example remained visible with a warning that it is not the visitor's order.

Still required for final submission: formal HTML/CSS validation, actual 200% browser zoom, a true JavaScript-disabled check, a fresh full keyboard and form pass, final tests in two current browsers, and working published-link checks after the final push. Will record the actual versions, conditions, findings, and retests in the evidence document.
