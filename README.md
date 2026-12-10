# AL-AZKA Tours & Travel

A responsive Hajj and Umrah travel landing page built with React, TypeScript,
Tailwind CSS and Supabase.

## Run locally

The supplied workspace folder name contains `&`, which can confuse npm's
Windows command shell. From PowerShell opened in the project folder, map it to
a temporary drive before running npm scripts:

```powershell
subst X: "$((Get-Location).Path)"
Set-Location X:\
npm install
npm run dev
```

After stopping the dev server, remove the temporary drive with `subst X: /d`.

## Enable enquiry submissions

1. Create a Supabase project and copy `.env.example` to `.env.local`.
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in `.env.local`.
3. Run `supabase/schema.sql` in the Supabase SQL Editor.
4. Restart the Vite development server.

The public form can insert enquiries only; row-level security does not allow
public reads. Keep the Supabase service-role key private and never add it to
the frontend.

## Build

```sh
npm run lint
npm run build
```
