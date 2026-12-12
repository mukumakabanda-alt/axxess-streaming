import { test } from "node:test";
import { strict as assert } from "node:assert";
import { rentalEnd } from "./rentalSchedule";
test("six hours from a Kitwe start time calculates the exact end", () =>
  assert.equal(rentalEnd("2026-12-11", "12:00", 6), "2026-12-11T16:00:00.000Z"));
test("overnight rentals end on the next day", () =>
  assert.equal(rentalEnd("2026-12-11", "22:00", 6), "2026-12-12T02:00:00.000Z"));
test("one month adds thirty days", () =>
  assert.equal(rentalEnd("2026-12-11", "12:00", 720), "2027-01-10T10:00:00.000Z"));
test("incomplete start time does not calculate an end", () =>
  assert.equal(rentalEnd("", "12:00", 6), null));
