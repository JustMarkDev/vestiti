import { qtyPatch, statusPatch } from "../../lib/plan.ts";
import type { UserState, UserStatus } from "../../lib/types.ts";

let item: Pick<UserState, "slug" | "status" | "qtyOwned" | "reason"> = {
  slug: "capo",
  status: "none",
  qtyOwned: 0,
  reason: null,
};

export const setStatus = (status: UserStatus, reason: "size" | "price" | null) => {
  item = { ...item, ...statusPatch(item as UserState, status, reason) };
};

export const setQty = (qty: -3 | 0 | 1 | 2 | 50 | 99 | 100) => {
  item = { ...item, ...qtyPatch(item as UserState, qty) };
};

export const ownedHasPieces = () => item.status !== "owned" || item.qtyOwned >= 1;

export const piecesStayBounded = () => item.qtyOwned >= 0 && item.qtyOwned <= 99;

export const reasonOnlyWhenDisliked = () => item.reason === null || item.status === "disliked";

export const wishlistHasNoPieces = () => item.status !== "wishlist" || item.qtyOwned === 0;

export const noneHasNoPieces = () => item.status !== "none" || item.qtyOwned === 0;
