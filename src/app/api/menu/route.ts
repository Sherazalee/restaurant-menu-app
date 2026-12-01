import { createDish, listDishes } from "@/lib/menu-db";
import { databaseError, menuError, readDish } from "@/lib/menu-http";

export async function GET() {
  try {
    return Response.json(await listDishes(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return databaseError("load the menu");
  }
}

export async function POST(request: Request) {
  const { dish, error } = await readDish(request);
  if (!dish) return menuError(error, 400);

  try {
    return Response.json(await createDish(dish), { status: 201 });
  } catch {
    return databaseError("add the dish");
  }
}
