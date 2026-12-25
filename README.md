# Odommo

**Blood that never gives up.** Odommo ("unstoppable" in Bengali) is a web app that connects blood donors with people in need across Bangladesh.

- **Live site:** https://odommo-blood.vercel.app
- **Server repository:** https://github.com/kfreza/odommo-server
- **Live API:** https://odommo-blood-server.vercel.app

## Test accounts

| Role | Email | Password |
|---|---|---|
| Admin | `admin@odommo.test` | `Admin@123` |
| Volunteer | `volunteer@odommo.test` | `Volunteer@123` |
| Donor | `donor@odommo.test` | `Donor@123` |

To try a payment, use Stripe's test card `4242 4242 4242 4242` with any future expiry date and any CVC.

## Purpose

When someone needs blood, families often search for a donor through phone calls and social media posts. Odommo puts it in one place: people post a request with the hospital, date and urgency, donors nearby offer to help, and volunteers and admins keep everything moving.

## Key features

**For everyone**
- Search donors by blood group, district and upazila, with an "only donors who can donate now" filter, and download the results as a PDF
- See open donation requests, the most urgent first
- Check which blood groups can donate to each other
- Ask the AI assistant about donating blood, in Bangla or English

**For donors**
- Register with a photo, blood group and location
- Create, edit, delete and follow donation requests, each marked normal, urgent or critical
- Offer to donate to someone else's request, and follow it on the My donations page
- Save the last donation date and see when it is possible to donate again
- Give funds with Stripe Checkout and see everyone's contributions
- Apply to become a volunteer

**For volunteers**
- See every donation request and mark donations as done or canceled
- See the statistics dashboard

**For admins**
- Everything a volunteer can do, and edit or delete any request
- Block and unblock users, and change their roles
- Approve or reject volunteer applications

**Built in**
- Login stays after a reload, on private pages too
- Filters, pages and searches live in the URL, so they survive a reload and can be shared
- Responsive layout for phone, tablet and desktop, loading skeletons, and less motion for people who ask their device for it

## Pages

| Page | Path | Who |
|---|---|---|
| Home | `/` | Everyone |
| Donation requests | `/donation-requests` | Everyone |
| Search donors | `/search` | Everyone |
| Login, Register | `/login`, `/register` | Everyone |
| Request details | `/donation-requests/[id]` | Logged in |
| Funding | `/funding` | Logged in |
| Dashboard home | `/dashboard` | Logged in (statistics for admins and volunteers) |
| Profile | `/dashboard/profile` | Logged in |
| My requests | `/dashboard/my-donation-requests` | Logged in |
| My donations | `/dashboard/my-donations` | Logged in |
| Create request | `/dashboard/create-donation-request` | Logged in, not blocked |
| Edit request | `/dashboard/edit-donation-request/[id]` | Owner, admin |
| Become a volunteer | `/dashboard/become-volunteer` | Donor |
| All requests | `/dashboard/all-blood-donation-request` | Admin, volunteer |
| All users | `/dashboard/all-users` | Admin |
| Volunteer requests | `/dashboard/volunteer-requests` | Admin |

## Packages

| Package | Used for |
|---|---|
| `next`, `react`, `react-dom` | App framework (App Router) |
| `better-auth` | Email and password login, sessions |
| `mongodb` | Database for BetterAuth |
| `jsonwebtoken` | Signing the token for the API |
| `@tanstack/react-query` | Loading and caching API data |
| `axios` | API requests |
| `react-hook-form`, `@hookform/resolvers`, `zod` | Forms and validation |
| `recharts` | Dashboard charts |
| `jspdf` | PDF download |
| `motion` | Scroll animations (Framer Motion) |
| `radix-ui`, `shadcn`, `class-variance-authority`, `cn`, `tw-animate-css` | UI components |
| `lucide-react`, `react-icons` | Icons |
| `sonner`, `next-themes` | Notifications |
| `tsx` | Running the seed script (development only) |

Styling uses Tailwind CSS 4, and everything is written in TypeScript.

## How login works

BetterAuth keeps the session in a secure cookie. For API calls, `/api/token` checks that session and signs a JWT that lasts one hour; the Express server verifies it with the same `JWT_SECRET` and reads the user's role from the database on every request.

## Run locally

You need Node.js 22 or newer, a MongoDB Atlas database, an [ImgBB](https://api.imgbb.com/) API key, and the [server](https://github.com/kfreza/odommo-server) running.

```bash
git clone https://github.com/kfreza/odommo.git
cd odommo
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open http://localhost:3000.

| Variable | Description |
|---|---|
| `MONGODB_URI` | Atlas connection string, same database as the server |
| `DB_NAME` | Database name, default `odommo` |
| `BETTER_AUTH_SECRET` | Long random text that protects sessions |
| `BETTER_AUTH_URL` | This site's address, without a slash at the end |
| `JWT_SECRET` | Must be the same as in the server |
| `NEXT_PUBLIC_API_URL` | The server's address, without a slash at the end |
| `NEXT_PUBLIC_IMGBB_API_KEY` | For profile photos |

New accounts are donors. Run `npm run seed:users` to create the test accounts above in the database from `.env.local`; it is safe to run again. Admins can then change roles on the All users page.

## Project structure

```text
scripts/          Creates the test accounts
src/
├── app/          Pages and API routes
├── features/     One folder per feature: components, hooks, API calls, validation
├── components/   Shared and UI components, layout
├── config/       Site details and navigation
├── constants/    Blood groups, statuses, roles
├── data/         Districts and upazilas of Bangladesh
├── hooks/        Shared hooks
├── lib/          Login, API client, dates and other helpers
└── proxy.ts      Sends logged-out visitors from private pages to login
```
