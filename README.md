# Task Manager

A static Task Manager that uses the Supabase REST API and can be hosted on GitHub Pages.

## Configure Supabase

Use a separate demonstration Supabase project containing only test data. In its SQL Editor, run `supabase.sql` to create the `tasks` table and the anonymous CRUD policy. The policy intentionally makes every row publicly readable and writable; do not use it for private or production data.

Copy the project URL and its **publishable** API key (or legacy `anon` key) into `config.json`:

```json
{
  "supabaseUrl": "https://PROJECT_ID.supabase.co",
  "supabasePublishableKey": "sb_publishable_...",
  "tableName": "tasks"
}
```

Never put a service-role key, secret API key, or database password in frontend files. Configure the Vistula student ID in the `#student-id` element in `index.html`.

## Run and deploy

Serve this directory over HTTP (for example, with `python -m http.server 8000`) and open `http://localhost:8000`. The app uses `fetch`, so opening `index.html` directly as a local file is not supported. To deploy, publish the repository root with GitHub Pages after adding the real project URL and publishable key to `config.json`.
