import { parseDishId } from "@/lib/menu";
import { deleteDish, updateDish } from "@/lib/menu-db";
import { databaseError, menuError, readDish } from "@/lib/menu-http";
import { requireAdmin } from "@/lib/auth-guard";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Context) {
  const { error: authError } = await requireAdmin();

  if (authError) {
    return authError;
  }

  const id = parseDishId((await params).id);

  if (id === null) {
    return menuError("Invalid dish ID.", 400);
  }

  const { dish, error } = await readDish(request);

  if (!dish) {
    return menuError(error, 400);
  }

  try {
    const updated = await updateDish(id, dish);

    return updated
      ? Response.json(updated)
      : menuError("Dish not found.", 404);
  } catch {
    return databaseError("update the dish");
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  const { error: authError } = await requireAdmin();

  if (authError) {
    return authError;
  }

  const id = parseDishId((await params).id);

  if (id === null) {
    return menuError("Invalid dish ID.", 400);
  }

  try {
    return await deleteDish(id)
      ? new Response(null, { status: 204 })
      : menuError("Dish not found.", 404);
  } catch {
    return databaseError("delete the dish");
  }
}