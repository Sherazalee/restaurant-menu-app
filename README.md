# Saffron & Stone

A seasonal restaurant menu built with Next.js App Router, TypeScript, Tailwind CSS, and Neon PostgreSQL. The page reads every displayed dish from Neon and supports adding, editing, and deleting dishes. Prices are displayed in USD.

## Local setup

1. Use Node.js 24 LTS and run `npm ci`.
2. In your Neon project's SQL Editor, run [the table schema](sql/schema.sql).
3. Copy `.env.example` to `.env.local` and set `DATABASE_URL` to your Neon connection string. Keep `.env.local` out of version control. The app reads this variable on the server.
4. Run `npm run dev` and open http://localhost:3000.

In Windows PowerShell, use `npm.cmd` if the shell blocks `npm.ps1`.

## Table SQL

```sql
CREATE TABLE IF NOT EXISTS menu_items (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name varchar(100) NOT NULL CHECK (char_length(btrim(name)) > 0),
  price numeric(8, 2) NOT NULL CHECK (price BETWEEN 0.01 AND 999999.99),
  description varchar(500) NOT NULL CHECK (char_length(btrim(description)) > 0)
);
```

## Optional starter dishes

After creating the table, run `SELECT count(*) FROM menu_items;` in the Neon SQL Editor. If the count is zero and you want sample data, run [the seed SQL](sql/seed.sql) once. It inserts four sample dishes. Skip this step if the table already has dishes.

## Screenshots

- [Desktop restaurant page](docs/screenshots/menu-desktop.png)
- [Mobile restaurant page](docs/screenshots/menu-mobile.png)
- [Add dish form](docs/screenshots/add-dish.png)
- [Delete dish confirmation](docs/screenshots/delete-dish.png)

## Checks

Run `npm test`, `npm run lint`, and `npm run build`. These commands do not require a database connection.

With Neon configured, start with an empty table to verify the empty menu, or run the optional seed to verify loading existing dishes. Add a dish, refresh to verify persistence, edit it, cancel a delete once, then confirm deletion and refresh again. Try editing or deleting a row removed in another session to verify the API's 404 response.

## Vercel setup

1. Use `restaurant-menu-app` as the project root. If the repository itself is rooted there, leave Vercel's Root Directory at the repository root.
2. Select the **Next.js** framework preset and **Node.js 24.x**. Use `npm ci` for installation and `npm run build` for the build. Keep the default Next.js output directory.
3. In **Settings → Environment Variables**, privately add `DATABASE_URL` with the Neon connection string for **Production**. If you need a Preview deployment, set `DATABASE_URL` for Preview with a separate Neon database or branch. Run the schema on each database you configure. [Vercel environment variables](https://vercel.com/docs/environment-variables)
4. Review access before publishing. The write routes have no authentication, so anyone who can reach the deployment can add, edit, or delete dishes.
