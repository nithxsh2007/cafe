# Morrow & Moss

A responsive neighborhood-café storefront with persistent SQLite accounts, sign-in, reservations, and pickup orders. The server uses Node.js built-ins only.

## Run locally

Requires Node.js 22.5 or newer.

```sh
npm start
```

Open [http://localhost:3000](http://localhost:3000). For development with automatic server restarts, run `npm run dev`. Set `PORT` to change the port and `CAFE_DB_PATH` to choose another SQLite database location. By default, data is stored in `data/cafe.sqlite`.

## Included features

- Mobile-friendly café homepage, fourteen-item menu, category filters, and a persistent shopping bag, including wholegrain biscuits and classic conventional biscuits.
- First-visit English, Hindi, Tamil, Telugu, or Malayalam choice, with localized ordering controls and INR prices.
- Saved light/dark theme preference and recipe details for each menu item.
- Nira Tech branding for the café storefront.
- Sign-up and sign-in with scrypt password hashes and secure, HTTP-only session cookies.
- Guest table reservations saved to SQLite.
- Pickup orders for signed-in customers or quick guest checkout using age and phone number; prices are validated and calculated on the server.
- Newsletter sign-ups saved to SQLite.
- View a signed-in customer's recent orders at `GET /api/orders`.
- Run the backend checks with `npm test`.

Newsletter addresses are stored locally; connect an email provider and add an unsubscribe flow before sending campaigns. Orders are recorded for pickup but don't yet include online payments or a staff dashboard. Guest order phone numbers and ages are stored locally with the order for fulfillment; add a privacy notice and retention policy before production. Update the sample address, opening hours, menu, and imagery with the café's real information before launch. Serve the site over HTTPS in production.
