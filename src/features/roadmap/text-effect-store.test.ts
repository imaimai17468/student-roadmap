import { Option } from "effect";
import { describe, expect, it } from "vite-plus/test";
import type { ProgressStorage } from "./progress-store.ts";
import {
  createTextEffectStore,
  TEXT_EFFECT_STORAGE_KEY,
  UNREAD_TEXT_EFFECT,
} from "./text-effect-store.ts";

const memoryStorage = (saved: readonly (readonly [string, string])[] = []) => {
  const items = new Map<string, string>(saved);
  const storage: ProgressStorage = {
    getItem: (key) => Option.getOrNull(Option.fromNullishOr(items.get(key))),
    setItem: (key, value) => {
      items.set(key, value);
    },
  };
  return { items, storage };
};

/** Fails the way a browser that refuses storage does, by raising an error. */
const refuse = (key: string): string => decodeURIComponent(`%${key}`);

describe(createTextEffectStore, () => {
  it("should type lines in when the reader never chose an effect", () => {
    expect(createTextEffectStore(memoryStorage().storage).current()).toBe(
      "typing"
    );
  });

  it("should read the effect saved under the v1 key when an earlier visit chose one", () => {
    const { storage } = memoryStorage([
      ["student-roadmap:text-effect:v1", "none"],
    ]);

    expect(createTextEffectStore(storage).current()).toBe("none");
  });

  it("should type lines in when the saved text is not an effect", () => {
    const { storage } = memoryStorage([[TEXT_EFFECT_STORAGE_KEY, "slow"]]);

    expect(createTextEffectStore(storage).current()).toBe("typing");
  });

  it("should read the chosen effect in a later lesson when the reader chose one", () => {
    const { items, storage } = memoryStorage();
    createTextEffectStore(storage).keep("none");

    expect([
      items.get(TEXT_EFFECT_STORAGE_KEY),
      createTextEffectStore(storage).current(),
    ]).toStrictEqual(["none", "none"]);
  });

  it("should keep the chosen effect for this visit when storage refuses to read or write", () => {
    const store = createTextEffectStore({
      getItem: refuse,
      setItem: (key) => {
        refuse(key);
      },
    });
    store.keep("none");

    expect(store.current()).toBe("none");
  });

  it("should read the effect another tab chose last when two tabs choose in turn", () => {
    const { storage } = memoryStorage();
    const thisTab = createTextEffectStore(storage);
    thisTab.keep("none");
    createTextEffectStore(storage).keep("typing");

    expect(thisTab.current()).toBe("typing");
  });

  it("should keep this visit's choice over an older saved one when storage refuses to save it", () => {
    const store = createTextEffectStore({
      getItem: () => "typing",
      setItem: (key) => {
        refuse(key);
      },
    });
    store.keep("none");

    expect(store.current()).toBe("none");
  });
});

describe("the text effect the server draws with", () => {
  it("should stay the default when a choice is made before the browser has taken over", () => {
    UNREAD_TEXT_EFFECT.keep("none");

    expect(UNREAD_TEXT_EFFECT.current()).toBe("typing");
  });
});
