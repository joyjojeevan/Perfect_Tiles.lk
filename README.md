# PerfectTiles.lk - Secure E-Commerce Web App

- - Overview \* \*

PerfectTiles.lk is a secure e-commerce web application built with the MERN stack.
It includes:

- Authentication via OIDC Identity Provider (OAuth 2.0 / OpenID Connect)

- User Profile Display (name, email, contact, country from IDP token)

- Order management (create, view, and manage orders — restricted to the logged-in user)

- Role-Based Access Control (RBAC):

        Users → can browse products, checkout, and view their own orders.

        Admins → can access Admin Dashboard.

        Super Admin → full control of product management (create, update, delete).

- Checkout with Stripe, PayPal Sandbox, and COD

- Security hardened against OWASP Top 10 vulnerabilities

* - Authentication & Access Control \* \*

    OIDC/OAuth Login via cloud-based IDP (Auth0 / Okta / Asgardeo).

    On successful login, the IDP issues an ID Token & Access Token.

    Access Token is used by the backend to:

        Validate the user

        Ensure users can only view/manage their own orders

    Logout handled via IDP session termination.

* - Admin & Super Admin Access \* \*
    Admin users (role = admin) → Can see Admin Dashboard link.

    Super Admin (email matches SUPERADMIN_EMAIL in .env) →

        Only this account can create, update, delete products.

        Other admins can still view admin UI but destructive actions return 403 Forbidden.

    Frontend: Add/Edit/Delete buttons only visible when the logged-in email = SUPERADMIN_EMAIL.

    Backend: Enforced via superAdmin middleware in authMiddleware.js.

* - Project Structure \* \*
    PerfectTiles.lk/
    ─ backend/ # Express + MongoDB server
    ─ frontend/ # React app
    ─ products_seed.json # Seed data for MongoDB
    ─ README.md

**\*** Environment Configuration **\***
---Backend (backend/.env)
PORT=5000
USE_HTTPS=false
SSL_KEY_PATH=
SSL_CERT_PATH=

        MONGO_URI=mongodb://localhost:27017/tiles_mern
        JWT_SECRET=yourRandomSecretHere

        FRONTEND_ORIGIN=http://localhost:3000
        FRONTEND_URL=http://localhost:3000

        # Super Admin
        SUPERADMIN_EMAIL=your.superadmin@email

        # Stripe
        STRIPE_SECRET_KEY=sk_test_xxx

        # PayPal
        PAYPAL_MODE=sandbox
        PAYPAL_CLIENT_ID=yourSandboxClientId
        PAYPAL_CLIENT_SECRET=yourSandboxSecret

        # OIDC / Auth0 / Okta
        GOOGLE_CLIENT_ID=
        GOOGLE_CLIENT_SECRET=

    ---Frontend (frontend/.env)
        REACT_APP_API_BASE=http://localhost:5000
        REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
        REACT_APP_PAYPAL_CLIENT_ID=yourSandboxClientId
        REACT_APP_LKR_RATE=300

**_ Database Setup _**
--- Import Seed Data

- mongoimport --db tiles_mern --collection products --file products_seed.json --jsonArray

**_ Running the App _**

- Backend
  cd backend
  npm install
  npm run dev
  Backend runs on http://localhost:5000

- Frontend
  cd frontend
  npm install
  npm start

Frontend runs on http://localhost:3000

Authentication
OIDC login (Auth0 / Okta / Asgardeo, etc.)
JWT stored in localStorage after login
Access token used for user profile & orders

Payments
Stripe: Use test card 4242 4242 4242 4242 with any future expiry, CVC, ZIP.
PayPal: Use sandbox buyer credentials from your PayPal developer account.
COD: Order is created directly with status Pending.

Security
Prevented OWASP Top 10 (XSS, SQLi, CSRF, broken auth, etc.)
HTTPS supported with USE_HTTPS=true + cert paths
Role-based access control
Super Admin restriction for product management

Deployment
For local HTTPS: generate certs via OpenSSL and set SSL_KEY_PATH & SSL_CERT_PATH.
For production: deploy with Heroku / Render / Vercel / AWS / GCP.
Use Let’s Encrypt SSL certificates in production.
Ensure .env values are set via environment variables on the hosting platform.

Submission Notes
GitHub repo must be public (remove secrets).
Include this README.md.
Upload products_seed.json for DB setup.
Blog post should explain security choices, OIDC integration, and challenges.
