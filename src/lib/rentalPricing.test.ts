import { test, expect } from "bun:test";
import { rentalPrice } from "./rentalPricing";

test("6 hours is the K80 minimum", () => expect(rentalPrice(6)).toBe(80));
test("cannot go below 6 hours", () => expect(rentalPrice(2)).toBe(80));
test("24 hours stays K120", () => expect(rentalPrice(24)).toBe(120));
test("3 days stays K350", () => expect(rentalPrice(72)).toBe(350));
test("7 days stays K700", () => expect(rentalPrice(168)).toBe(700));
test("1 month is the K1500 maximum", () => { expect(rentalPrice(720)).toBe(1500); expect(rentalPrice(2000)).toBe(1500); });
test("prices between tiers scale up", () => { expect(rentalPrice(12)).toBe(95); expect(rentalPrice(48)).toBe(235); });
