# Task Manager

A static task management app for the Vistula assignment. It uses the Supabase REST API to list, add, edit, complete, and delete tasks. The student ID is set to **73942**.

## Project links

- Repository: <https://github.com/Emmanuel-73942/Vistula-task-manager->
- Deployed application: <https://emmanuel-73942.github.io/Vistula-task-manager-/>

These are the current repository and Pages URLs. The assignment specifies the repository name `vistula-task-manager` and a dedicated course GitHub username; this repository currently uses different names.

## Supabase setup

`config.json` is configured with this demo project and its public publishable key:

- Project: `https://crqbohwttpsmkinytswd.supabase.co`
- Table: `tasks`

The `tasks` table has been created in the configured Supabase project. The deployed REST endpoint currently returns a permission error for the anonymous role. Run [`supabase.sql`](supabase.sql) in the Supabase SQL Editor to enable Row Level Security and grant anonymous CRUD access. The policy permits public access to every row, so use this project only for demonstration/test data, never private or production data.

Only a public publishable (or legacy `anon`) key belongs in frontend configuration. Never add a service-role key, secret API key, or database password to this repository.

## Team collaboration

- My contribution to my partner’s repository: https://github.com/74017-audrey/vistula--task--manager/pull/1
- My partner’s contribution to my repository: https://github.com/Emmanuel-73942/Vistula-task-manager-/pull/1/changes
