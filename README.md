# MWINO Sport 4 Development Uganda

Community sports-for-development website built with React, Vite, Tailwind CSS v4, React Router, and Supabase.

## Run locally

```sh
npm install
```

For live Supabase data, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` to `.env.local`. The Vite app needs these public client values in its runtime environment. Then start Vite:

```sh
npm run dev
```

Vite prints the local URL. To create a production bundle, run `npm run build`.

## Set up Supabase

1. Open the Supabase SQL Editor for your project and run [`supabase/schema.sql`](supabase/schema.sql).
2. In Supabase Authentication settings, disable new user sign-ups so only accounts created by staff are allowed.
3. Copy the project URL and anon/publishable key into `.env.local`. Never put a service role key in the browser app.
4. Create staff accounts from Supabase Dashboard → Authentication → Users. The website has no public sign-up form.
5. Restart Vite after changing `.env.local`.

The `photos` bucket is public for image display. Upload and delete operations require a signed-in Supabase user. Row-level security limits public database access and prevents visitors from reading enquiries.

## Routes

- `/` home
- `/news` and `/news/:slug` stories
- `/gallery` photos
- `/events` upcoming events
- `/contact` contact form and details
- `/admin/login` staff sign-in
- `/admin` staff dashboard and content tools

Public pages use the Stitch export content as a fallback until Supabase is configured. Upcoming event dates come from the events table so the website does not show unconfirmed dates.
