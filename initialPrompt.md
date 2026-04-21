# Initial Prompt

Build me an online store for handmade wool clothes called "For a Good Time". This is a complete e-commerce storefront where customers can browse, search, add to cart, and buy products.

The store needs:

- A product catalog stored in a Supabase database
- Collections (categories) like "Mantel Clocks", "Wall Clocks", "Desk Clocks"
- Individual product pages with image, description, price, and "Add to Cart" button
- A shopping cart (slide-over drawer + dedicated page) persisted in local Storage
- Cart with quantity controls (increase, decrease, remove)
- Checkout flow using Stripe Checkout with automatic tax calculation
- Order confirmation emails via Resend after successful payment
- Product search
- Customer accounts with magic link login and order history
- An admin dashboard (restricted to my email) showing products, orders, and revenue

Pages I need:

- / (homepage with hero, value props, featured products)
- /collections (all collections)
- /collections/all (all products)
- /collections/:handle (single collection)
- /products/:handle (product detail)
- /cart (full cart page)
- /checkout (order summary, redirect to Stripe)
- /checkout/success (post-payment confirmation)
- /search (product search)
- /account (customer login + order history)
- /admin (admin dashboard)

Some of these pages have been created using the Stitch mcp server:
LandingPage.tsx - Hero, Curator's Choice bento, philosophy section, footer
ProductCatalog.tsx - Editorial asymmetric grid, filter sidebar
ProductDetail.tsx -The Solstice Mantle PDP, sticky info column, reviews
ShoppingCart.tsx - Split checkout — cart summary + delivery/payment form
MyOrders.tsx -Order archive with bento hero for latest order
CustomerLogin.tsx - Two-column sign-in
AdminDashboard.tsx - Curator Portal — sidebar, stats, orders table
AdminDashboard.tsx - Curator Portal — sidebar, stats, orders table
index.ts - Barrel file exporting all 8

The server is defined in this project under .vscode/mcp.json. The stitch mcp server is currently running. The stitch project ID is "projects/293059371454469530".

Use a warm, earthy design theme (cream backgrounds, brown and terracotta accents, serif headings). The store should feel premium and handcrafted, not generic.

For payment processing, use Stripe Checkout Sessions. The flow: frontend sends cart items to a server function, the function creates a Stripe Checkout Session with line items and shipping options (free standard, $9.99 express, $24.99 overnight), and redirects the customer to Stripe's hosted checkout. After payment, Stripe sends a webhook that saves the order and sends a confirmation email.

Make it look like a real store someone would actually buy from.

## Tech Stack

React
Tailwind
Supabase
Resend
Render (for remote deployment)

The following will also be needed in the index.html head:

<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800&family=Manr
  ope:wght@200..800&display=swap" rel="stylesheet" />                                                                         
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"        
  rel="stylesheet" />

The images are currently placeholders and will need to be replaced with actual products.