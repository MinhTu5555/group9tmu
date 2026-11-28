# Tokusatsu Shop

## Project Overview

Tokusatsu Shop is a front-end e-commerce website for Japanese Tokusatsu toys and collectibles. The current product catalogue focuses on the **Super Sentai** category, including robots and combination toys from *Hyakujuu Sentai Gaoranger* and *Ninpuu Sentai Hurricanger*.

The website is built with HTML, CSS, and vanilla JavaScript. Product information and shopping-cart data are handled in the browser.

## Main Features

### 1. Homepage and Category Navigation
- `index.html` is the homepage.
- The homepage contains a hero section and a **Shop by category** section.
- Selecting **Super Sentai** opens `super-sentai.html`.
- Other category links are placeholders and do not currently have dedicated product pages.

### 2. Product Catalogue and Search
- `product.html` displays all products defined in the `PRODUCTS` array in `script.js`.
- The search field filters products by product name as the user types.
- Each product provides a link to its detail page and an **Add** button.
- `super-sentai.html` uses the same product-rendering function but filters the catalogue to products whose category is `Super Sentai`.

### 3. Product Details
- `product-detail.html` displays an individual product.
- The selected product is identified by the `id` query parameter, for example:
  `product-detail.html?id=gao-god`
- The detail page shows the product image, name, category, description, and price.
- Users can select a quantity, add the item to the cart, or use **Buy now** to add it and open the cart.

### 4. Shopping Cart
- `cart.html` displays the products currently in the cart.
- Users can increase or decrease item quantities and remove products.
- Subtotals and the total amount are recalculated from product prices and quantities.
- The cart is stored in browser `localStorage`, so it remains available after refreshing the page in the same browser.

### 5. Checkout Demo
- `checkout.html` collects the customer's name, phone number, email, delivery address, payment method, and an optional note.
- The page displays an order summary and total.
- Submitting the form creates a demo order record in browser `localStorage`, clears the cart, and displays an order confirmation.
- This is a front-end demonstration only. It does not send orders to a server, contact the store, process bank transfers, or charge a payment method.

## Project Files

| File | Purpose |
|---|---|
| `index.html` | Homepage and category navigation |
| `product.html` | Full product catalogue and search |
| `super-sentai.html` | Products filtered by the Super Sentai category |
| `product-detail.html` | Reusable product detail page |
| `cart.html` | Shopping cart interface |
| `checkout.html` | Customer information and demo order confirmation |
| `main.css` | Shared layout, styling, and responsive rules |
| `script.js` | Product data and all front-end interactions |
| `images/` | Product and homepage images |
| `README.md` | Project overview and usage instructions |
| `LLM_Usage.md` | Disclosure of LLM-assisted development |

## How to Run

1. Extract the project files while preserving the `images` folder structure.
2. Keep the HTML files, `main.css`, and `script.js` in the same project root.
3. Open `index.html` in a modern web browser. For a more consistent local development setup, use a simple local web server or the Live Server extension in Visual Studio Code.
4. Use the homepage's **Super Sentai** category link to open the category page.
5. Add products to the cart, change quantities, and proceed to checkout to try the demo flow.

The HTML pages refer to `logo.png` in the project root. Add the shop logo there if it is not included in the supplied project archive. Font Awesome icons and some category logos are loaded from external URLs, so those assets require an internet connection.

## Product Data

The catalogue is maintained in the `PRODUCTS` array near the top of `script.js`. Each product has:
- `id`: unique identifier used by detail-page links and cart records
- `name`: displayed product name
- `price`: numeric price in VND
- `image`: relative path to the product image
- `category`: category used by the category page filter
- `description`: product description shown on the detail page

To add a product, create a new object in this array and place its image in the appropriate location under `images/`. To make it appear on the Super Sentai page, set its category to exactly `Super Sentai`.

## Technical Notes and Limitations

- No backend, database, user account system, or real payment gateway is connected.
- Cart and demo order records are stored locally in the current browser using `localStorage`. They are not synchronized between devices or users.
- Clearing browser site data can remove the locally stored cart and demo orders.
- Product availability, shipping fees, and payment completion are not verified by a server.
- The project is a front-end prototype and should not be used to collect real customer or payment information.
