# Amazon Clone

A front-end clone of Amazon's shopping experience, built from scratch with vanilla HTML, CSS, and JavaScript. The project covers the full flow of an e-commerce site: browsing products, managing a cart, checking out, placing an order, and tracking deliveries — all powered by ES modules and localStorage, with no frameworks or build tools.

## 🚀 Live Demo

👉 [Click here to view the live project](https://ismayilovadilber66.github.io/amazon-clone/amazon.html)

## Features

Home page – Product grid rendered dynamically from a data layer, with an "Add to Cart" flow and live cart-quantity updates in the header.
Cart & Checkout – Editable item quantities, item deletion, delivery date options, and an order summary with an automatically calculated payment breakdown (subtotal, shipping, tax, total).
Order placement – Orders are generated and persisted to localStorage, then cleared from the cart after checkout.
Order history – A dedicated Orders page lists past orders, with a "Buy it again" action that adds the previous items back to the cart.
Package tracking – A Tracking page visualizes delivery progress for a given order/product.
Responsive design – Layouts adapt across breakpoints using CSS media queries, flex-shrink, and clamp() for fluid sizing.
Accurate money handling – A small utility module avoids floating-point rounding issues when working with prices.

## Tech Stack

HTML5 & CSS3 (BEM naming convention)
Vanilla JavaScript (ES Modules)
Day.js for date formatting (loaded via CDN)
Font Awesome for icons (loaded via CDN)
Browser localStorage for data persistence — no backend or database required

## Project Structure

```
amazon-clone-project/
├── amazon.html # Home page (product grid)
├── checkout.html # Cart & checkout page
├── orders.html # Order history page
├── tracking.html # Delivery tracking page
├── components/ # Reusable UI builders (header, product card)
├── data/ # Data layer (products, cart, orders, delivery options)
├── scripts/ # Page-specific logic and UI rendering
│ ├── checkout/ # Order summary & payment summary logic
│ └── utils/ # Shared helpers (e.g. money formatting)
├── styles/
│ ├── shared/ # Global styles & header styles
│ └── pages/ # Page-specific styles
└── images/ # Logos and assets
```

## Getting Started

This is a static front-end project with no dependencies or build step.

Clone the repository:

bash git clone https://github.com/<ismayilovadilber66>/<amazon-clone>.git

Open the folder in your editor.
Serve it with any static server (recommended, since the scripts use ES Modules):

VS Code: install the Live Server extension and click "Go Live", or
Run npx serve from the project root.

Open amazon.html in your browser to start browsing.

Opening the HTML files directly via file:// may not work correctly because <script type="module"> requires a server to handle imports.

## Status

This is a learning project built step by step to practice core front-end concepts: DOM manipulation, component-based rendering, state persistence, and responsive layout — without relying on any framework.

## License

This project is for educational purposes and is not affiliated with or endorsed by Amazon.
