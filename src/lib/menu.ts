export type DishInput = {
  name: string;
  price: string;
  description: string;
};

export type Dish = DishInput & { id: number };

export function parseDish(value: unknown): DishInput {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error("Enter a name, price, and description.");
  }
  const fields = value as Record<string, unknown>;
  const name = typeof fields.name === "string" ? fields.name.trim() : "";
  const description = typeof fields.description === "string" ? fields.description.trim() : "";
  const price = typeof fields.price === "string" || typeof fields.price === "number"
    ? String(fields.price).trim()
    : "";

  if (!name || name.length > 100 || name.includes("\0")) {
    throw new Error("Enter a dish name between 1 and 100 characters.");
  }
  if (!/^\d{1,6}(?:\.\d{1,2})?$/.test(price) || Number(price) <= 0) {
    throw new Error("Enter a price from 0.01 to 999999.99 with up to two decimal places.");
  }
  if (!description || description.length > 500 || description.includes("\0")) {
    throw new Error("Enter a description between 1 and 500 characters.");
  }

  return { name, price: Number(price).toFixed(2), description };
}

export function parseDishId(value: string): number | null {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 && id <= 2147483647 && String(id) === value
    ? id
    : null;
}
