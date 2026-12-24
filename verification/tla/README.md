# Formal verification

`plan.tla.ts` uses [tla-ts](https://tla-ts.com) to check the wardrobe state changes in `lib/plan.ts`:

- an owned item has at least one piece;
- quantities stay between 0 and 99;
- only a disliked item keeps a dislike reason;
- items that are not owned have no pieces.

```sh
bun run formal
```
