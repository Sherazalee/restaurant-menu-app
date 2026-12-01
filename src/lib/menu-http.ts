import { parseDish } from "./menu";

export function menuError(error: string, status: number) {
  return Response.json({ error }, { status });
}

export async function readDish(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return { error: "Send the dish as valid JSON." };
  }
  try {
    return { dish: parseDish(body) };
  } catch (error) {
    return { error: (error as Error).message };
  }
}

export function databaseError(action: string) {
  if (!process.env.DATABASE_URL) {
    return menuError("The menu database has not been configured.", 503);
  }
  return menuError(`Could not ${action}. Please try again.`, 503);
}
