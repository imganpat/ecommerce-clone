# E-commerce Clone

A front-end e-commerce project built using React, where users can browse products, manage the cart with sign in and login functionality using firebase.

[Live Demo](https://ecommerce-clone-9amdy2b8k-ganpats-projects-9dcae5b6.vercel.app/)

If the above button dosen't work try this
1. Link one: https://ecommerce-clone-9amdy2b8k-ganpats-projects-9dcae5b6.vercel.app/
1. Link two: https://ecommerce-clone-peach.vercel.app/

## Features
1. Product listing with real data from a fake API
1. Product details page
1. Category-based filtering
1. Add to cart, update quantity, remove items
1. Cart data stored in localStorage
1. Mock checkout flow
1. User authentication (signup / login) using Firebase
1. Responsive design for desktop and mobile
1. Protected checkout route (login required)

## Tech Stack

- React and React Router
- Context API (for cart and auth state)
- Tailwind CSS
- Firebase Authentication
- Fake Store API (Escuelajs)

##  Project Structure
```
src/
 ├── components/     # Reusable UI components
 ├── pages/          # Page-level components
 ├── contexts/       # Auth and Cart context
 ├── services/       # API and Firebase setup
 ├── App.jsx
 ├── main.jsx
```

## How to Run Locally
### 1. Clone the repository
``` bash
git clone https://github.com/imganpat/ecommerce-clone.git
cd ecommerce-clone
```
### 2. Install dependencies
```bash
npm install
```

### 3. Create a .env file in the root and add your Firebase config
```js
VITE_FIREBASE_API_KEY = your_key
VITE_FIREBASE_AUTH_DOMAIN = your_domain
VITE_FIREBASE_PROJECT_ID = your_project_id
VITE_FIREBASE_STORAGE_BUCKET = your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID = your_sender_id
VITE_FIREBASE_APP_ID = your_app_id
```

### 4. Start the development server
```bash
npm run dev
```
