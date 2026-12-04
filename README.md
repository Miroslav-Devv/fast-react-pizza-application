# Fast React Pizza Co.

A pizza ordering web application featuring cart management, checkout with geolocation address autofill, and live order status tracking.

**Live Demo:** [https://fast-react-pizza-theta-one.vercel.app/16:27](https://fast-react-pizza-theta-one.vercel.app/16:27)

> **Note:** Course-based learning project, extended and improved by me.

## Screenshots

### Desktop

|                                                    |                                                    |
| :------------------------------------------------: | :------------------------------------------------: |
|  ![Desktop screenshot 1](readme-assets/image.png)  | ![Desktop screenshot 2](readme-assets/image-1.png) |
| ![Desktop screenshot 3](readme-assets/image-2.png) | ![Desktop screenshot 4](readme-assets/image-3.png) |

### Mobile

<img src="readme-assets/image-4.png" alt="Mobile screenshot" width="320" />

## Tech Stack

- **React**
- **React Router** (`loaders` and `actions`)
- **Redux Toolkit** (`listener middleware`, `async thunk`)
- **Tailwind CSS v4**

## What I Added Myself

- **Persistent cart and username in `localStorage` via `listener middleware`** with safe read/write utilities and protection against corrupted data.
- **Order history with live status updates** (`/orders` route storing recent orders in state and refreshing their statuses via loader).
- **Checkout error handling without losing form state**, preserving user inputs when validation or submission errors occur.
- **`errorElement` nested inside the main layout**, allowing route-level errors to render gracefully without breaking the surrounding app shell.
- **A "Go back" button** for quick and intuitive navigation to the previous view.
- **Fixes for original course bugs** (including safer state handling, calculations, and edge cases).

## Getting Started

```bash
npm install
npm run dev
```

## Known Limitations

- **Shared demo API** — created orders and status updates live on a public test backend and can be viewed or modified by other users.
- **Browser-only order history** (`localStorage`) — clearing browser storage, switching devices, or using incognito mode will reset local order history.
- **Cart prices are locked when added** — if menu item prices change after being added to the cart, existing cart items retain their original price.
