import type { Item, Season } from "../../types.ts";

export const item = (i: Omit<Item, "tier" | "axes"> & Partial<Pick<Item, "tier" | "axes">>): Item => ({
  tier: "utile",
  axes: [],
  ...i,
});

export const ALL: Season[] = ["primavera", "estate", "autunno", "inverno"];
export const MID: Season[] = ["primavera", "autunno"];
export const COLD: Season[] = ["autunno", "inverno"];
export const WARM: Season[] = ["primavera", "estate"];
