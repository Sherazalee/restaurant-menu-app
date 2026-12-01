import assert from "node:assert/strict";
import { test } from "node:test";
import { parseDish, parseDishId } from "../src/lib/menu.ts";

const validDish = {
  name: "  Chef’s Special ",
  price: "12.5",
  description: "  A seasonal dish.  ",
};

test("trims text and normalizes prices to two decimal places", () => {
  assert.deepEqual(parseDish(validDish), {
    name: "Chef’s Special",
    price: "12.50",
    description: "A seasonal dish.",
  });
  assert.equal(parseDish({ ...validDish, price: 0.01 }).price, "0.01");
  assert.equal(parseDish({ ...validDish, price: "999999.99" }).price, "999999.99");
});

test("rejects invalid, out-of-range, and over-precision prices", () => {
  for (const price of ["", "-1", "0", "1.234", "1e2", "1000000", "NaN", Infinity, null, true]) {
    assert.throws(() => parseDish({ ...validDish, price }), /Enter a price/);
  }
});

test("rejects missing or oversized dish text and invalid request bodies", () => {
  for (const name of ["  ", "x".repeat(101), 90]) {
    assert.throws(() => parseDish({ ...validDish, name }), /dish name/);
  }
  for (const description of [" ", "x".repeat(501), "null\0byte"]) {
    assert.throws(() => parseDish({ ...validDish, description }), /description/);
  }
  for (const body of [null, [], true, "dish"]) {
    assert.throws(() => parseDish(body), /name, price, and description/);
  }
});

test("accepts only canonical positive PostgreSQL integer IDs", () => {
  assert.equal(parseDishId("1"), 1);
  assert.equal(parseDishId("2147483647"), 2147483647);
  for (const id of ["0", "01", "-1", "2.5", "1e2", "1\n", " 1", "2147483648", ""]) {
    assert.equal(parseDishId(id), null);
  }
});
