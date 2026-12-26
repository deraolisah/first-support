<!-- https://firstringsupport.com/ -->

<!-- https://firstringnow.com/ -->

<!-- https://www.cloudflare.com/products/turnstile/ -->


# First Ring Support — Starter

Initial Sprint 1 scaffold for the First Ring Support AI receptionist SaaS.

## Requirements
- Node.js 20 or newer
- npm
- MongoDB Atlas connection string or local MongoDB

## Setup
1. Extract the project.
2. Copy `.env.example` to `.env` in the project root.
3. Add your `MONGODB_URI` and a strong `SESSION_SECRET`.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start both apps:

   ```bash
   npm run dev
   ```

Frontend: http://localhost:5173  
API health: http://localhost:5000/api/v1/health/

## Notes
- This is a foundation scaffold, not a production-ready authentication system.
- The health endpoint currently requires a successful MongoDB connection because the server connects before listening.
- Do not commit `.env`.
- Next implementation tasks: User, Business and Membership models; validation; authentication; email verification; tenant-aware authorization.
