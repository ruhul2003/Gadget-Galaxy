# Gadget Galaxy - Modern Tech E-Commerce Platform

Gadget Galaxy is a modern Next.js and TypeScript e-commerce platform for consumer technology, smartphones, ultrabooks, and accessories.

## 🚀 Features

- **Storefront & Catalog:** Built with Next.js App Router, React 19, Tailwind CSS v4, and Framer Motion animations.
- **Database & Architecture:** Scalable document modeling with MongoDB and Mongoose.
- **Authentication:** Robust session management and role-based access control with Better Auth.
- **Payments:** Encrypted Stripe checkout with support for card payments and Cash on Delivery.
- **Device Comparison:** Side-by-side technical evaluation of device specs in a persistent drawer.
- **Trade-In Estimator:** Real-time trade-in valuation calculator based on device condition and depreciation.
- **Warranty Verification:** Instant hardware IMEI and serial number coverage validation.
- **Order Tracking:** Multi-stage visual delivery timeline with live order updates.
- **Merchant Management:** Dedicated dashboards for sellers to list, update, and manage inventory.
- **Dark Mode:** System-wide dark/light mode toggle with theme persistence.

---

## ☁️ Vercel Deployment Setup

### 1. Environment Variables in Vercel Dashboard
Before deploying on Vercel, navigate to **Project Settings > Environment Variables** and configure:

| Variable | Description | Example |
| :--- | :--- | :--- |
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/?retryWrites=true` |
| `DB_NAME` | Database name | `Gadget-Galaxy` |
| `BETTER_AUTH_SECRET` | Secret key for session encryption | 32+ character random string |
| `BETTER_AUTH_URL` | Production application URL | `https://your-project.vercel.app` |
| `NEXT_PUBLIC_APP_URL` | Client application URL | `https://your-project.vercel.app` |
| `STRIPE_SECRET_KEY` | Stripe private key | `sk_live_...` or `sk_test_...` |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe public key | `pk_live_...` or `pk_test_...` |

### 2. Deployment Instructions
1. Push your repository to GitHub.
2. In the [Vercel Dashboard](https://vercel.com/new), select **Import Project** and link the `Gadget-Galaxy` repository.
3. Framework preset will automatically be detected as **Next.js**.
4. Add all environment variables listed above.
5. Click **Deploy**.

---

## 💻 Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Compile for production
npm run build

# Start production server
npm start
```
