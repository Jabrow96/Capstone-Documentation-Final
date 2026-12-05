IMJUSTPRINTING CAPSTONE SITE

Open index.html in a browser to explore the three connected pages:
- index.html introduces the shop, shows a product concept, compares starting prices, and explains the service.
- configure.html collects a part idea, filament, color, size, infill, finish, and quantity.
- checkout.html shows a fixed example summary and a payment-choice demonstration.

The shared styles are in styles.css. navigation.js only opens and closes the small-screen menu. The original drawing is assets/part-diagram.svg.

IMPORTANT INFO
- Configuration choices appear in the checkout page address, but the summary remains a fixed cable-clip example. The page explains that it is not the visitor's order.
- Payment choices are a demonstration only. The site does not accept card details, send or save an order, or process payment.
- Prices are starting estimates, not quotes. The estimate does not recalculate when print choices change.
- Check that a part and material suit their intended use before relying on a printed part.

The project is a static capstone site.

FINAL TESTS
- Opened all three pages, followed the configuration-to-checkout flow, and confirmed the local illustration loads.
- HTML and CSS validation passed. Each page has one main landmark and one main heading.
- All three pages worked at 320px, 768px, and 1280px, and at 200% browser zoom, with no page-level horizontal overflow.
- Keyboard testing confirmed visible focus, working navigation, Escape closing the mobile menu, and focus returning to the menu button.
- Invalid dimensions and a missing payment choice were blocked; valid entries continued to the demonstration note.
- Reduced-motion preferences minimized transitions and disabled smooth scrolling. With JavaScript disabled, all navigation links remained available.
- The final checks passed in Google Chrome and Mozilla Firefox.
- Retested with a desk hook, PETG, blue, 90mm length, and quantity 3. Those choices appeared in the checkout address; the fixed cable-clip example remained and the page explained that it is not the visitor's order.
