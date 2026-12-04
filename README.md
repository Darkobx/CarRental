# RACERZ Car Rental

A React single-page portfolio project for a premium car-rental concept.

## Run locally

Open a terminal in the folder containing this `package.json`, then run:

```bash
npm install
npm start
```

The development server opens at `http://localhost:3000`.

Create a production build with:

```bash
npm run build
```

> Run these commands from the project root (the folder containing `package.json`), not from its parent folder.

## Included improvements

- Responsive navigation with a collapsible mobile menu and active-page state.
- Responsive hero carousel with working fleet navigation.
- Responsive fleet cards and vehicle selection.
- Shared vehicle-selection state persisted in browser local storage.
- Dynamic cart/selection page with remove and clear actions.
- Responsive global layout, footer, and page spacing.
- Keyboard focus visibility and reduced-motion CSS support.

## Current limitations

This is a front-end portfolio project. It does not yet include a backend, real-time vehicle availability, payment processing, user accounts, or a connected booking service. The contact form is a visual front-end form and needs a backend or form provider before it can send messages.

Vehicle values shown in the fleet are the existing listed values, not rental rates. Confirm actual rental pricing and availability through a future booking integration.
