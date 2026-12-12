import { describe, expect, it } from "vite-plus/test";
import type { InputKind, Motion } from "./motion.ts";
import { motionFor } from "./motion.ts";

describe(motionFor, () => {
  it.each<readonly [Motion, boolean, InputKind]>([
    ["move", false, "pointer"],
    ["fade", true, "pointer"],
    ["instant", false, "keyboard"],
    ["instant", true, "keyboard"],
  ])(
    "should %s when reduced motion is %s and the input is %s",
    (motion, reducesMotion, input) => {
      expect(motionFor(reducesMotion, input)).toBe(motion);
    }
  );
});
