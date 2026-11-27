# Task Manager

A static task management app for the Vistula assignment. It uses the Supabase REST API to list, add, edit, complete, and delete tasks. The student ID is set to **73942**.

## Supabase setup

`config.json` is configured with this demo project and its public publishable key:

- Project: `https://crqbohwttpsmkinytswd.supabase.co`
- Table: `tasks`

The `tasks` table has been created in the configured Supabase project. For a fresh project, run [`supabase.sql`](supabase.sql) in its SQL Editor to create the table, enable Row Level Security, and grant anonymous CRUD access. The policy permits public access to every row, so use this project only for demonstration/test data, never private or production data.

Only a public publishable (or legacy `anon`) key belongs in frontend configuration. Never add a service-role key, secret API key, or database password to this repository.

## GitHub Pages

The repository is pushed to GitHub on the `main` branch. GitHub Pages deployment still needs to be enabled in the repository settings (Settings → Pages); select the `main` branch and `/ (root)` as the publishing source. Once the Supabase table is created and Pages has finished deploying, the app is available at the Pages URL shown in those settings.
