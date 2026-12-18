# Plan TLA-ts model

`plan.tla.ts` model-checks the pure wardrobe state transitions in `lib/plan.ts`:
`statusPatch` and `qtyPatch` are applied to a single item by every possible
call, with bounded quantities (`-3`, `0`, `1`, `2`, `50`, `99`, `100`) and
every status (`none`, `wishlist`, `owned`, `disliked`) plus both dislike
reasons.

It checks that:

- an owned item always has at least one piece;
- piece counts stay between 0 and 99;
- only a disliked item keeps a dislike reason;
- wishlist and none items carry no pieces.

The model found that increasing the quantity of a disliked item moved it to
`owned` but kept the old dislike reason, so the reason was shown on an owned
item. `qtyPatch` now clears the reason whenever the resulting status is not
`disliked`.

## Run

```sh
bun run formal
```

Expected ending: `Model checking completed. No error has been found.`
