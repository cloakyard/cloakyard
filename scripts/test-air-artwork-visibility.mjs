import assert from "node:assert/strict";
import test from "node:test";
import { mountAirArtwork } from "../design/air/artwork.mjs";

test("a completed illustration uses the last visibility change delivered for its replay button", () => {
  let notify;
  const win = Object.assign(new EventTarget(), {
    navigator: {},
    matchMedia: () => Object.assign(new EventTarget(), { matches: false }),
    IntersectionObserver: class {
      constructor(callback) {
        notify = callback;
      }
      observe() {}
      disconnect() {}
    },
  });
  const replay = Object.assign(new EventTarget(), {
    setAttribute(key, value) {
      this[key] = value;
    },
  });
  const root = {
    ownerDocument: Object.assign(new EventTarget(), {
      defaultView: win,
      querySelectorAll: () => [],
    }),
    querySelector: () => replay,
    dataset: {},
    animate() {},
  };
  let runs = 0;
  const artwork = mountAirArtwork(root, {
    run: async () => {
      runs++;
    },
    settle() {},
  });
  try {
    assert.equal(runs, 0, "Do not fetch a frame sheet before the artwork enters view");
    notify([{ isIntersecting: true }]);
    assert.equal(runs, 1);
    artwork.finish();
    for (const visible of [true, false]) {
      notify([{ isIntersecting: !visible }, { isIntersecting: visible }]);
      assert.equal(replay["aria-disabled"], String(!visible));
      assert.equal(replay.tabIndex, visible ? 0 : -1);
      assert.equal(root.dataset.artState, "complete");
    }
  } finally {
    artwork.destroy();
  }
});
