Gadget Galaxy is a modern Next.js and TypeScript e-commerce platform for tech gadgets.
The storefront is built with React 19, Tailwind CSS v4, and Framer Motion animations.
Product and user data are stored in MongoDB using Mongoose schemas.
User authentication and sessions are handled securely with Better Auth.
Payments and checkout flows are powered by Stripe integration.
The homepage highlights featured gadgets with a modern showcase layout.
Shoppers can filter products by tech category and browse a responsive grid.
Each product card supports a Quick View modal for fast specification inspection.
Users can save favorite devices using the global Wishlist context and page.
The Gadget Comparison drawer lets shoppers compare device specs side by side.
Flash Deals banners display live countdown timers for limited-time offers.
The shopping cart tracks order progress and shows the free shipping threshold.
Customers can complete purchases through a structured multi-step checkout page.
An interactive Order Tracking page visualizes delivery status on a timeline.
The AI-powered Gadget Finder quiz recommends devices tailored to user needs.
A built-in AI Chat Assistant helps visitors answer product and store questions.
The Personal Shopper route offers guided product suggestions based on preferences.
Store admins can use the Data Analyzer to inspect catalog and sales insights.
An AI product generator API helps merchants draft item descriptions quickly.
The Trade-In estimator calculates instant store credit for eligible used devices.
Customers can verify coverage using the Serial Number and IMEI Warranty tool.
An interactive Tech FAQ accordion answers common shipping and warranty questions.
Merchants can add, edit, and manage gadget inventory through dedicated item pages.
Role-based dashboards provide tailored views for buyers, sellers, and administrators.
Customer reviews and ratings are managed through dedicated review API endpoints.
Real-time notifications keep users updated on account and order activity.
A floating Back to Top button displays circular scroll progress across pages.
Theme preferences are managed globally through the ThemeContext provider.
Responsive navigation and footer components organize links across all store pages.
Database seeding is available through a dedicated seed API route for development.
Run npm run dev to start the local Next.js development server.
Run npm run build to compile the application for production deployment.

Search and brand filtering allow customers to locate electronics with instant responsive queries.
The device comparison drawer enables side-by-side technical evaluation of mobile and computing specs.
The instant trade-in estimator provides real-time quotes based on device wear and market depreciation.
An IMEI and serial verification tool validates genuine hardware coverage and active service plans.
The AI personal shopper utilizes contextual preference matching to recommend optimal gear.
Secure payment processing is powered by Stripe with encrypted card authorization and order receipts.
Verified customer reviews and rating breakdowns give authentic feedback on gadget longevity.
Full dark mode support with Tailwind CSS delivers comfortable viewing across OLED screens.
Built with Next.js App Router and TypeScript for scalable e-commerce performance and zero-downtime deployment.