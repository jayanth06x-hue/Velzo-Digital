# VELZO DIGITAL — Agency Website

A responsive agency website and private enquiry dashboard built with React, Vite and Supabase.

## Features

- Dark navy, electric-blue and orange agency landing page
- Services, portfolio examples, process, about/team and contact sections
- Project enquiry form stored in Supabase
- Private email/password admin login
- Admin dashboard with lead search, status filters, lead details, assignment and internal notes
- Row Level Security (RLS): public users can insert enquiries but cannot read them; approved admins can manage them

## 1. Requirements

- Node.js 20 or newer
- GitHub account
- Vercel account
- Supabase account

## 2. Create Supabase project

1. Go to https://supabase.com/ and create a new project.
2. Choose a strong database password and save it privately.
3. Wait for the database to finish provisioning.
4. Open **SQL Editor** -> **New query**.
5. Open `supabase/schema.sql` from this project, copy the full contents and run it.
6. Go to **Project Settings -> API** (or **Data API**) and copy:
   - Project URL
   - Publishable key (or legacy anon public key)
7. Do NOT use the `service_role` or secret key in the browser or in a `VITE_` environment variable.

## 3. Create the first private admin

1. In Supabase, open **Authentication -> Users**.
2. Add a user with your agency email and a strong password. Do not enable public sign-ups for this dashboard.
3. Copy the new user's UUID.
4. Open SQL Editor and run this statement, replacing the placeholder with the exact UUID:

   ```sql
   insert into public.admin_users (user_id)
   values ('PASTE-AUTH-USER-UUID-HERE');
   ```

5. Open **Authentication -> URL Configuration**.
6. Set your local site URL to `http://localhost:5173` while testing. Later, add your deployed Vercel URL to the allowed redirect URLs if needed.
7. Repeat the admin membership insert for each trusted team member you want to grant dashboard access to. Each person should have their own Supabase Auth user.

## 4. Run locally

1. Extract the project folder.
2. Open it in VS Code.
3. Open a terminal in the project folder.
4. Run:

   ```bash
   npm install
   ```

5. Copy `.env.example` to a new file named `.env`.
6. Add your Supabase project values:

   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
   ```

7. Start the local development server:

   ```bash
   npm run dev
   ```

8. Open the local URL shown in the terminal, usually `http://localhost:5173`.
9. Test the public enquiry form. Then open `/admin` and sign in with the admin account you created.

## 5. Push to GitHub

1. Create a new empty GitHub repository named `velzo-digital`.
2. Upload the extracted project files and folders to the repository root (not inside an extra nested folder).
3. Make sure `package.json`, `index.html`, `src/` and `supabase/` are visible at the repository root.
4. Do not upload `.env` or any secrets. `.gitignore` excludes `.env`.

If using Git from the terminal:

```bash
git init
git add .
git commit -m "Initial VELZO DIGITAL agency website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/velzo-digital.git
git push -u origin main
```

## 6. Deploy on Vercel

1. Go to https://vercel.com/ and sign in with GitHub.
2. Select **Add New -> Project**.
3. Import your `velzo-digital` repository.
4. Framework preset: Vite.
5. Build command: `npm run build`.
6. Output directory: `dist`.
7. Open **Environment Variables** and add:

   - `VITE_SUPABASE_URL` = your Supabase Project URL
   - `VITE_SUPABASE_ANON_KEY` = your Supabase publishable/anon key

8. Add the variables to Production, Preview and Development environments as appropriate.
9. Click Deploy.
10. After deployment, open the Vercel URL and test the public form and `/admin`.

## 7. Important launch checks

- Replace `Team Member 02` and `Team Member 03` in `src/App.jsx` with your friends' approved display names.
- Replace `hello@velzodigital.com` with your real agency email.
- Replace the generic WhatsApp link in the footer with your agency WhatsApp link, using `https://wa.me/91XXXXXXXXXX`.
- Only show projects as completed client work if they really are. The included project cards are clearly described as examples/concepts.
- Add your real contact details, privacy policy and terms before collecting enquiries at scale.
- Test on mobile and desktop.
- Confirm an anonymous visitor can submit an enquiry but cannot view the leads table.
- Confirm a non-admin authenticated user cannot read leads.
- Confirm only UUIDs inserted into `admin_users` can use the admin dashboard.
- Use strong unique passwords and enable MFA on the Supabase and GitHub/Vercel accounts.

## 8. How to add another team admin

1. Create a separate user in Supabase **Authentication -> Users**.
2. Copy that user's UUID.
3. Run:

   ```sql
   insert into public.admin_users (user_id)
   values ('NEW-TEAM-MEMBER-UUID');
   ```

Do not share one admin login among all team members.

## 9. Troubleshooting

### Enquiry form says it cannot submit
- Check the Vercel environment variables.
- Confirm `schema.sql` ran successfully.
- Confirm the public insert policy exists on `public.leads`.
- After changing Vercel environment variables, redeploy.

### Admin login works but enquiries do not load
- Confirm the signed-in user's UUID exists in `public.admin_users`.
- Confirm the admin read/update policies exist.
- Check the browser console and Supabase logs.

### Website does not show the latest code
- Confirm the latest commit is on the connected GitHub branch.
- In Vercel, check Deployments and make sure the latest commit deployed.
- Redeploy after environment variable changes.

### Never do these
- Never put the Supabase `service_role` key in frontend code.
- Never commit `.env` to GitHub.
- Never make the leads table publicly readable.
- Never create an open public admin signup form.
