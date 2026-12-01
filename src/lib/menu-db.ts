import { neon } from "@neondatabase/serverless";
import type { Dish, DishInput } from "./menu";

function database() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is missing.");
  return neon(url);
}

export async function listDishes() {
  const sql = database();
  return await sql`
    SELECT id, name, price::text AS price, description
    FROM menu_items ORDER BY id
  ` as Dish[];
}

export async function createDish(dish: DishInput) {
  const sql = database();
  const [row] = await sql`
    INSERT INTO menu_items (name, price, description)
    VALUES (${dish.name}, ${dish.price}, ${dish.description})
    RETURNING id, name, price::text AS price, description
  `;
  return row as Dish;
}

export async function updateDish(id: number, dish: DishInput) {
  const sql = database();
  const [row] = await sql`
    UPDATE menu_items SET name = ${dish.name}, price = ${dish.price},
      description = ${dish.description}
    WHERE id = ${id}
    RETURNING id, name, price::text AS price, description
  `;
  return row as Dish | undefined;
}

export async function deleteDish(id: number) {
  const sql = database();
  const [row] = await sql`DELETE FROM menu_items WHERE id = ${id} RETURNING id`;
  return Boolean(row);
}
