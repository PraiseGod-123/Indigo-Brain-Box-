# Connecting Indigo to Supabase (about 10 minutes)

You only do this once. Until it's done, the site runs in **preview mode**: everything works,
but data stays in your browser and sign-up / login are switched off.

## 1. Create the project

1. Go to **supabase.com**, sign in, and click **New project**.
2. Name it `indigo`, create a strong **database password** (save it in a password manager),
   and pick a **region** close to most of your users (for a worldwide audience, a European region is a good middle ground).
3. Click **Create new project** and wait a minute or two while it sets up.

## 2. Create the database tables

1. In the left menu, open **SQL Editor** → **New query**.
2. Open the file `supabase/schema.sql` from this project, copy **all** of it, and paste it in.
3. Click **Run**. You should see "Success. No rows returned".
4. Check: open **Table Editor**. You should see `profiles`, `saved_ideas`, `roadmap_steps`, `estimates`,
   `validations`, `business_plans`, `chat_messages`, `activity_events`, `contact_messages` and `subscriptions`.

Running the file again later is safe; it won't delete anything.

## 3. Tell Supabase where your website lives

1. Open **Authentication** → **URL Configuration**.
2. **Site URL:** `http://localhost:5173`
3. **Redirect URLs:** click **Add URL** and add `http://localhost:5173/**`
4. Click **Save**.

When the site goes live, change the Site URL to your real domain (for example `https://indigobrainbox.com`)
and add `https://indigobrainbox.com/**` to the Redirect URLs. Keep the localhost one for testing.

## 4. Connect the website

1. Click the **Connect** button at the top of the Supabase dashboard (or go to **Settings → API Keys**).
2. Copy the **Project URL** and the **Publishable key** (starts with `sb_publishable_`).
   Do **not** copy the secret key.
3. In your project folder (the one with `package.json`), make a copy of `.env.example` named **`.env.local`**:
   ```bash
   cp .env.example .env.local
   ```
4. Open `.env.local` and paste the two values after the `=` signs:
   ```
   VITE_SUPABASE_URL=https://abcdefghijkl.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxxxxxxxxxxxxxx
   ```
5. Stop the dev server (Ctrl + C) and start it again with `npm run dev`. The site only reads this file when it starts.

## 5. Try it

1. Open `http://localhost:5173/signup` and create an account with a real email address.
2. Supabase sends a confirmation email. Click the link and you'll land on your dashboard.
3. Save an idea, tick a roadmap step, then check **Table Editor → saved_ideas** in Supabase. Your data is there.

## Optional: sign in with Google

The "Continue with Google" button works once Google is switched on:
**Authentication → Sign In / Providers → Google**. Supabase walks you through creating a Google OAuth client;
it needs a Google Cloud account. Until then, the button shows a friendly "not switched on yet" message.

## Optional: emails

Supabase sends confirmation and password-reset emails for free, but only a few per hour, which is fine for testing.
Before launch, connect your own email service (for example Resend, Postmark or SendGrid) under
**Authentication → Emails → SMTP Settings**, so emails come from your own address and aren't limited.

## Where to see your data

- **Table Editor**: every user's profile, ideas, plans and chats.
- **activity_events** table: everything users do (sign-ups, ideas saved, roadmap steps, chats…).
- **admin_daily_activity** (under Table Editor → Views): daily totals per event.
- **contact_messages**: messages sent from the Contact page.
- **Authentication → Users**: everyone who has signed up.

## Keep in mind

- `.env.local` is listed in `.gitignore`, so it won't be uploaded if you use GitHub.
- The **Free** Supabase plan pauses a project after a week with no activity. Before launch, move to **Pro**
  for daily backups and no pausing.
