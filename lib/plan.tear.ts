import { type Choice, assert, choice, host, test } from "@anomaly/tear/mbt";
import { defaultState, qtyPatch, statusPatch } from "./plan.ts";
import type { UserState, UserStatus } from "./types.ts";

type Act = { op: "status"; status: UserStatus; reason: string | null } | { op: "qty"; qty: number };
type Reply = UserState;
type Snap = { status: UserStatus; qtyOwned: number };

type App = { state: UserState };

const armadio = host<App, Act, Reply, Snap>({
  open: () => ({ state: defaultState({ slug: "item" }) }),
  act: (app, a) => {
    const patch = a.op === "status" ? statusPatch(app.state, a.status, a.reason) : qtyPatch(app.state, a.qty);
    app.state = { ...app.state, ...patch, slug: "item" };
    return app.state;
  },
  observe: (app) => ({ status: app.state.status, qtyOwned: app.state.qtyOwned }),
});

export default test<Act, { qty: number }, { armadio: typeof armadio }>({
  id: "armadio-status",
  maxSteps: 10,
  hosts: { armadio },
  state: () => ({ qty: 0 }),
  choices(): Array<Choice<Act>> {
    return [
      choice<Act>({ op: "status", status: "owned", reason: null }, 2),
      choice<Act>({ op: "status", status: "wishlist", reason: null }),
      choice<Act>({ op: "status", status: "disliked", reason: "colore" }),
      choice<Act>({ op: "status", status: "none", reason: null }),
      choice<Act>({ op: "qty", qty: 0 }, 2),
      choice<Act>({ op: "qty", qty: 3 }),
      choice<Act>({ op: "qty", qty: 120 }),
    ];
  },
  act(w, a) {
    w.hosts.armadio.send(a);
  },
  reply(w, sent, reply) {
    const s = reply as Reply;
    if (sent.action.op === "status") {
      if (sent.action.status === "owned") {
        assert(s.qtyOwned >= 1, "owned-has-a-piece", `owned has ${s.qtyOwned} pieces`);
      } else if (sent.action.status === "disliked") {
        assert(
          s.qtyOwned === w.state.qty,
          "disliked-keeps-pieces",
          `disliked changed ${w.state.qty} pieces to ${s.qtyOwned}`,
        );
      } else {
        assert(s.qtyOwned === 0, "not-owned-has-no-pieces", `${sent.action.status} kept ${s.qtyOwned} pieces`);
      }
    } else {
      const want = Math.max(0, Math.min(99, Math.trunc(sent.action.qty)));
      assert(s.qtyOwned === want, "qty-is-clamped", `qty ${sent.action.qty} became ${s.qtyOwned}, wanted ${want}`);
      if (want > 0) {
        assert(s.status === "owned", "pieces-mean-owned", `qty ${want} left status ${s.status}`);
      } else {
        assert(s.status !== "owned", "no-pieces-not-owned", `qty 0 left status ${s.status}`);
      }
    }
    w.state.qty = s.qtyOwned;
  },
  check(w) {
    const snap = w.snapshots.armadio;
    assert(snap.qtyOwned === w.state.qty, "snapshot-matches", `snapshot ${snap.qtyOwned} vs ${w.state.qty}`);
    assert(snap.status !== "owned" || snap.qtyOwned > 0, "owned-has-qty", `owned with ${snap.qtyOwned}`);
  },
});
