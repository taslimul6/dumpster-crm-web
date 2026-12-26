# EcoCollect — Web

Frontend of **EcoCollect**, a smart waste collection and recycling platform. Households and businesses request a pickup, operators collect and sort the waste, and admins run the service.

- **Live site:** https://dumpster-crm-web.vercel.app
- **API repository:** https://github.com/taslimul6/dumpster-crm-server

## Features

**Public**
- Home, About, Services, Waste Categories, Privacy and Terms pages
- Registration and login with email or Google

**Customer**
- Request a pickup: categories, estimated weight, photos, address and time slot
- Track request status, get notifications and pay through Stripe
- Payment history, illegal dumping reports and profile
- AI waste assistant

**Operator**
- Assigned requests, pickup scheduling and actual weight recording
- Sorting and recycling records

**Admin**
- Dashboard with charts
- Manage requests, categories, operators, areas and dumping reports

## Request workflow

`Requested → Approved → Scheduled → Collected → Awaiting payment → Paid → Completed`

The final fee is calculated from the actual weight and the price saved on the request.

## Tech stack

Next.js (App Router) · React · Tailwind CSS · shadcn/ui · Better Auth (email, Google, JWT) · MongoDB · Recharts · Motion

## Run locally

Requires Node.js 24, a MongoDB database and the [API](https://github.com/taslimul6/dumpster-crm-server) running.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open http://localhost:3000.

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI`, `MONGODB_DB` | Database (same as the API) |
| `BETTER_AUTH_URL` | Address of this web app |
| `BETTER_AUTH_SECRET` | Random secret for sessions |
| `NEXT_PUBLIC_API_URL` | Address of the API |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google login (redirect URI: `<BETTER_AUTH_URL>/api/auth/callback/google`) |

## Roles

New accounts are customers. The first admin is set from the API project (`npm run make-admin -- email`), and admins create operator accounts from the dashboard.
