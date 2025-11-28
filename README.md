# PixelEra
PixelEra is a full-stack MERN application that provides AI-powered image background removal. It operates on a credit-based system, allowing users to sign up, receive free credits to try the service, and purchase more credits using the Cashfree payment gateway.

🔗 **[Live Demo](https://pixel-era.vercel.app)**

## Core Features
- **Full-Stack Architecture**:
    - Frontend: A modern, responsive UI built with React, Vite, and Tailwind CSS.
    - Backend: A Node.js/Express server that manages API requests, user data, and payment logic.
- **AI Background Removal**: Integrates with the Clipdrop API to perform fast and accurate background removal.
- **User Authentication**: Secure sign-up, sign-in, and user management handled by Clerk.
- **Credit-Based System**: Users receive 5 free credits upon signing up and can purchase additional credits through the “Buy Credits” page.
- **Payment Integration**: Built-in payment flow using Cashfree to create orders and handle payment confirmation webhooks.
- **Database**: Uses MongoDB (via Mongoose) to store user data, including clerkId and creditBalance.
- **Modern UI/UX**: Includes an interactive "before & after" image slider, a dark mode toggle, and a seamless file upload process.


## Getting Started

#### 1. Clone the repository
```bash
git clone https://github.com/ImSonu2030/PixelEra.git
cd pixelera
```

#### 2. Install dependencies
```bash
npm install
```

#### 3. Create a .env file and add your credentials
```bash
VITE_CLIPDROP_API_KEY=your_clipdrop_key
CLERK_PUBLISHABLE_KEY=your_clerk_key
CASHFREE_CLIENT_ID=your_cashfree_client_id
CASHFREE_SECRET_KEY=your_cashfree_secret
MONGO_URI=your_mongodb_connection_string
```

#### 4. Run the app
```bash
npm run dev
```

## Tech Stack
<p align="left">
  <img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" width="30" alt="React" title="React" style="margin-right: 10px;" />
  <img src="https://vitejs.dev/logo.svg" width="30" alt="Vite" title="Vite" style="margin-right: 10px;"/>
  <img src="https://tailwindcss.com/_next/static/media/tailwindcss-mark.d52e9897.svg" width="30" alt="Tailwind CSS" title="Tailswind css" style="margin-right: 10px;"/>
  <img src="https://nodejs.org/static/logos/jsIconGreen.svg" width="30" alt="Node.js" title="Node.js" style="margin-right: 10px;"/>
  <img src="https://webimages.mongodb.com/_com_assets/cms/kuyj3d95v5vbmm2f4-horizontal_white.svg" width="100" alt="MongoDB" title="MongoDB" style="margin-right: 10px;"/>
  <img src="https://avatars.githubusercontent.com/u/49538330?s=48&v=4" width="30" alt="Clerk" title="Clerk authentication" style="margin-right: 10px;"/>
  <img src="https://avatars.githubusercontent.com/u/25682196?s=200&v=4" width="30" alt="Cashfree" title="Cashfree payment gateway" style="margin-right: 10px;"/>
  <img src="https://registry.npmmirror.com/@lobehub/icons-static-png/1.74.0/files/dark/clipdrop.png" width="30" alt="Clipdrop" title="Clipdrop by Jasper" />
</p>

# PixelEra - Mutation Testing Project
### CSE 731: Software Testing | Term I 2025-26

This repository contains the source code and mutation testing suite for **PixelEra**, a full-stack MERN application providing AI-powered image background removal services.

## Project Details

* **Testing Strategy:** Mutation Testing (Unit & Integration Level)
* **Total Lines of Code:** >1,000+ (Server + Client)
* **Primary Tool:** [Stryker Mutator](https://stryker-mutator.io/)

---
## Team Contribution:

| Name | Roll Number | Contributions |
| :--- | :--- | :--- |
| Sonu Kumar Mahto | MT2024152 | Client side testing |
| Mohit Shah | MT2024137 | backend side testing |

## Testing Tools & Environment

* **Mutation Framework:** Stryker Mutator
* **Backend Testing:** Mocha, Chai, Sinon, Supertest
* **Frontend Testing:** Vitest, React Testing Library, JSDOM
* **Language:** JavaScript / Node.js

---



## Test Case Strategy & Mutation Operators

We utilized **Mutation Testing** to verify the robustness of our test suite. The goal was to ensure our tests could "strongly kill" mutants (deliberate faults) introduced into the codebase.

### 1. Unit Level Mutation Operators
We targeted specific logic within individual functions and components.
* **Arithmetic Operator:**
    * *Scenario:* In `paymentController.js` and `imageController.js`, calculations for user credits were mutated (e.g., `balance + 1` → `balance - 1`).
    * *Result:* Killed by assertions checking exact credit balances after transactions.
* **Conditional Expression:**
    * *Scenario:* In `auth.js` and `Navbar.jsx`, conditional checks like `if (!token)` or `isSignedIn ?` were mutated to `true` or `false`.
    * *Result:* Killed by tests simulating both authorized and unauthorized states.
* **Method Call Removal:**
    * *Scenario:* In `Upload.jsx`, the `handleFileChange()` function call was removed.
    * *Result:* Killed by frontend tests asserting that file selection updates the UI state.

### 2. Integration Level Mutation Operators
We targeted the interaction between API endpoints, Middleware, and the Database.
* **Block Statement Removal:**
    * *Scenario:* In `UserController.js` (Webhook handler), entire `case` blocks for `user.created` or `user.deleted` were removed.
    * *Result:* Killed by integration tests (`api.test.js`) verifying that database records are actually created/deleted upon webhook events.
* **String Literal Mutation:**
    * *Scenario:* In `paymentController.js`, the payment status string `"SUCCESS"` was mutated to `"Stryker was here"`.
    * *Result:* Killed by tests ensuring database updates *only* occur when the status is exactly "SUCCESS".
* **Equality Operator:**
    * *Scenario:* In the API routes, checks for specific header values or HTTP status codes were mutated.
    * *Result:* Killed by `supertest` requests asserting strict 200 OK or 401 Unauthorized responses.

---

## Testing Results

We performed mutation testing on the frontend and backend to satisfy the code volume requirement (>1000 lines).

### **Summary**
* **Server-Side (Logic Heavy):** Achieved a high mutation score (**~74%**), demonstrating that critical business logic (Payments, Authentication, Credits) is rigorously tested and strongly kills mutants.
* **Client-Side (Functional):** Focused on functional correctness (rendering, state updates) rather than visual styling. The score reflects functional coverage, with surviving mutants primarily being cosmetic (CSS classes) which do not affect application logic.

### **Detailed Report**

**Server Results (Backend Logic)**
| File | Mutation Score | Covered | Mutants Killed |
| :--- | :--- | :--- | :--- |
| **All files** | **74.34%** | **77.40%** | **111** |
| `auth.js` (Middleware) | 88.24% | 93.75% | 15 |
| `imageController.js` | 84.62% | 86.84% | 33 |
| `UserController.js` | 70.45% | 75.61% | 29 |
| `paymentController.js` | 65.38% | 66.67% | 34 |

**Client Results (Frontend Functionality)**
| File | Mutation Score | Covered | Mutants Killed |
| :--- | :--- | :--- | :--- |
| **All files** | **15.56%** | **19.44%** | **7** |
| `Steps.jsx` | 100.00% | 100.00% | 1 |
| `Footer.jsx` | 50.00% | 50.00% | 1 |
| `Header.jsx` | 50.00% | 50.00% | 1 |
| `Testimonials.jsx` | 50.00% | 50.00% | 1 |
| `Upload.jsx` | 17.65% | 42.86% | 9 |

---

## Run Mutation Test
1. Client
    ```bash
    cd client
    npm install

    npx stryker run
    ```

2. Server
    ```bash
    cd server
    npm install

    npm run test:mutation
    ```
