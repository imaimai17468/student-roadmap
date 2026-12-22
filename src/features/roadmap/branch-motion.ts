import { Array, Match, Option } from "effect";
import {
  BRANCH_MOTION_DURATIONS,
  COMB_GROWTH,
  GROWTH_AXIS_MIN,
} from "./branch-motion.tuning.ts";
import type { GraphLayout, PlacedEdge, PlacedNode } from "./graph.ts";
import type { MapCustomStyle } from "./map-custom-style.ts";
import type { Motion } from "./motion.ts";
import type { ShownMap } from "./shown-map.ts";

/** When a box or a line moves, in milliseconds after the motion starts to play. */
interface MotionStep {
  readonly delay: number;
  readonly duration: number;
}

/**
 * How a box or a line moves: drawn out of the box above and popping in, or
 * fading, as under reduced motion.
 */
type BranchLook = Exclude<Motion, "instant">;

/**
 * Which way a motion goes: boxes and lines coming in below a box that opened,
 * or going away below a box that closed.
 */
type BranchDirection = "open" | "close";

/** The boxes and lines a closing branch hides, which the map draws until it ends. */
type LeavingPart = Pick<ShownMap, "edges" | "nodes">;

/**
 * The boxes and lines moving because the reader opened or closed a branch, if
 * any. A motion is first drawn `set`, where what it moves stands where it
 * starts, and then `run`, where it stands where it ends, so the stylesheet
 * plays the change between the two. The motion ends `lasts` after it runs.
 */
export type BranchMotion =
  | { readonly kind: "still" }
  | {
      readonly boxes: ReadonlyMap<string, MotionStep>;
      readonly direction: BranchDirection;
      readonly edges: ReadonlyMap<string, MotionStep>;
      readonly kind: "moving";
      readonly lasts: number;
      readonly leaving: LeavingPart;
      readonly look: BranchLook;
      readonly phase: "set" | "run";
    };

export const STILL_BRANCHES: BranchMotion = { kind: "still" };

type Layout = Pick<GraphLayout, "edges" | "nodes">;

const keysOf = (map: Pick<ShownMap, "nodes">): ReadonlySet<string> =>
  new Set(map.nodes.map((box) => box.key));

const edgeIdsOf = (map: Pick<ShownMap, "edges">): ReadonlySet<string> =>
  new Set(map.edges.map((edge) => edge.id));

/** The lines of `layout` that `ids` holds and `others` does not, in the layout's order. */
const edgesBetween = (
  layout: Layout,
  ids: ReadonlySet<string>,
  others: ReadonlySet<string>
): readonly PlacedEdge[] =>
  layout.edges.filter((edge) => ids.has(edge.id) && !others.has(edge.id));

/** How a line of `part` grows within `step`, a level's growth. */
const combStepOf = (part: PlacedEdge["part"], step: MotionStep): MotionStep => {
  if (part === "trunk") {
    return { delay: step.delay, duration: step.duration * COMB_GROWTH.trunk };
  }
  if (part === "branch") {
    return {
      delay: step.delay + step.duration * COMB_GROWTH.branchStart,
      duration: step.duration * (1 - COMB_GROWTH.branchStart),
    };
  }
  return step;
};

/**
 * How a line of `part` draws back within `step`: the comb's growth played
 * backwards, so the branches draw back first and the trunk last.
 */
const combRetractOf = (
  part: PlacedEdge["part"],
  step: MotionStep
): MotionStep => {
  const forwards = combStepOf(part, step);
  return {
    delay: 2 * step.delay + step.duration - forwards.delay - forwards.duration,
    duration: forwards.duration,
  };
};

/**
 * A box a change adds, how many levels below the boxes drawn before it sits,
 * and its place among the `count` boxes it pops in with: those that share its
 * level and the first drawn box they are laid out from, or only itself where
 * it is laid out from no drawn box.
 */
interface AddedBox {
  readonly box: PlacedNode;
  readonly count: number;
  readonly index: number;
  readonly level: number;
}

/**
 * The boxes `added`, each 1 level deep where it is laid out from no box drawn
 * after the change or from a box drawn before it, and one level deeper than
 * the shallowest box it is laid out from otherwise.
 */
const addedBoxesOf = (
  added: readonly PlacedNode[],
  drawnAfter: ReadonlySet<string>
): readonly AddedBox[] => {
  const byKey = new Map(added.map((box) => [box.key, box]));
  const drawnParentsOf = (box: PlacedNode) =>
    box.parentKeys.filter((key) => drawnAfter.has(key));
  const levelOf = (box: PlacedNode): number =>
    1 +
    Array.match(
      drawnParentsOf(box).map((key) =>
        Option.match(Option.fromNullishOr(byKey.get(key)), {
          onNone: () => 0,
          onSome: levelOf,
        })
      ),
      {
        onEmpty: () => 0,
        onNonEmpty: (levels) => Math.min(...levels),
      }
    );
  const levels = Map.groupBy(
    added.map((box) => ({ box, level: levelOf(box) })),
    ({ level }) => level
  );
  return [...levels.values()].flatMap((sameLevel) =>
    [
      ...Map.groupBy(sameLevel, ({ box }) =>
        Option.getOrElse(Array.head(drawnParentsOf(box)), () => box.key)
      ).values(),
    ].flatMap((group) =>
      group.map((entry, index) => ({ ...entry, count: group.length, index }))
    )
  );
};

/** How long after the first of its siblings `added` pops in. */
const popOffsetOf = ({ count, index }: AddedBox): number => {
  const { stagger, staggerMin, staggerSpan } = BRANCH_MOTION_DURATIONS;
  return (
    index * Math.min(stagger, Math.max(staggerMin, staggerSpan / (count - 1)))
  );
};

type Steps = readonly (readonly [string, MotionStep])[];

const moving = (
  direction: BranchDirection,
  look: BranchLook,
  boxes: Steps,
  edges: Steps,
  leaving: LeavingPart
): BranchMotion => ({
  boxes: new Map(boxes),
  direction,
  edges: new Map(edges),
  kind: "moving",
  lasts: Math.max(
    ...[...boxes, ...edges].map(([, step]) => step.delay + step.duration)
  ),
  leaving,
  look,
  phase: "set",
});

const NOTHING_LEAVING: LeavingPart = { edges: [], nodes: [] };

/** A line a change adds, with the level of the shallowest added box it leads to. */
interface AddedEdge {
  readonly edge: PlacedEdge;
  readonly level: number;
}

/**
 * When the lines to each level of the boxes `added` grow, the first level's
 * first, and each next level's once half the last pop of the level above has
 * played.
 */
const growthsOf = (added: readonly AddedBox[]): readonly MotionStep[] => {
  const { grow, pop } = BRANCH_MOTION_DURATIONS;
  const deepest = Math.max(...added.map(({ level }) => level));
  const lastPopAt = (level: number) =>
    Math.max(
      ...added.flatMap((entry) => {
        if (entry.level === level) {
          return [popOffsetOf(entry)];
        }
        return [];
      })
    );
  return Array.unfold(
    { growth: { delay: 0, duration: grow }, level: 1 },
    (state) =>
      Option.liftPredicate(state, ({ level }) => level <= deepest).pipe(
        Option.map(({ growth, level }) => [
          growth,
          {
            growth: {
              delay:
                growth.delay + growth.duration + lastPopAt(level) + pop / 2,
              duration: grow,
            },
            level: level + 1,
          },
        ])
      )
  );
};

/**
 * Each of `added` popping in once the lines to its level have grown, and
 * each of `edges` growing with its level, as `growths` times the levels.
 */
const openingStepsOf = (
  added: readonly AddedBox[],
  edges: readonly AddedEdge[],
  growths: readonly MotionStep[]
) => {
  const growthAt = (level: number) =>
    Option.toArray(Array.get(growths, level - 1));
  return {
    boxes: added.flatMap((entry) =>
      growthAt(entry.level).map((growth): readonly [string, MotionStep] => [
        entry.box.key,
        {
          delay: growth.delay + growth.duration + popOffsetOf(entry),
          duration: BRANCH_MOTION_DURATIONS.pop,
        },
      ])
    ),
    lines: edges.flatMap(({ edge, level }) =>
      growthAt(level).map((growth): readonly [string, MotionStep] => [
        edge.id,
        combStepOf(edge.part, growth),
      ])
    ),
  };
};

const openingOf = (
  addedNodes: readonly PlacedNode[],
  addedEdges: readonly PlacedEdge[],
  drawnAfter: ReadonlySet<string>,
  look: BranchLook
): BranchMotion => {
  const added = addedBoxesOf(addedNodes, drawnAfter);
  const edges = addedEdges.flatMap((edge): readonly AddedEdge[] => {
    const levels = added.flatMap(({ box, level }) => {
      if (edge.targetKeys.includes(box.key)) {
        return [level];
      }
      return [];
    });
    return Array.match(levels, {
      onEmpty: () => [],
      onNonEmpty: (reached) => [{ edge, level: Math.min(...reached) }],
    });
  });
  if (look === "fade") {
    const fade = { delay: 0, duration: BRANCH_MOTION_DURATIONS.fadeIn };
    return moving(
      "open",
      look,
      added.map(({ box }) => [box.key, fade]),
      edges.map(({ edge }) => [edge.id, fade]),
      NOTHING_LEAVING
    );
  }
  const steps = openingStepsOf(added, edges, growthsOf(added));
  return moving("open", look, steps.boxes, steps.lines, NOTHING_LEAVING);
};

const closingOf = (
  removed: readonly PlacedNode[],
  edges: readonly PlacedEdge[],
  look: BranchLook
): BranchMotion => {
  const { fadeOut, retract, retractAfter, shrink } = BRANCH_MOTION_DURATIONS;
  const leavingPart = { edges, nodes: removed };
  if (look === "fade") {
    const fade = { delay: 0, duration: fadeOut };
    return moving(
      "close",
      look,
      removed.map((box) => [box.key, fade]),
      edges.map((edge) => [edge.id, fade]),
      leavingPart
    );
  }
  return moving(
    "close",
    look,
    removed.map((box) => [box.key, { delay: 0, duration: shrink }]),
    edges.map((edge) => [
      edge.id,
      combRetractOf(edge.part, { delay: retractAfter, duration: retract }),
    ]),
    leavingPart
  );
};

/**
 * How the boxes and lines change when a toggle the reader pressed takes the
 * map from drawing `before` to drawing `after`, played as `motion` says: the
 * boxes `after` adds pop in, level by level, once the lines to them have
 * grown, and the boxes it drops shrink away before their lines draw back. A
 * change from the keyboard switches at once and moves nothing, and so does a
 * change that adds and drops nothing.
 */
export const branchMotionOf = (
  layout: Layout,
  before: Pick<ShownMap, "edges" | "nodes">,
  after: Pick<ShownMap, "edges" | "nodes">,
  motion: Motion
): BranchMotion => {
  if (motion === "instant") {
    return STILL_BRANCHES;
  }
  const drawnBefore = keysOf(before);
  const drawnAfter = keysOf(after);
  const edgesBefore = edgeIdsOf(before);
  const edgesAfter = edgeIdsOf(after);
  const added = after.nodes.filter((box) => !drawnBefore.has(box.key));
  if (Array.isReadonlyArrayNonEmpty(added)) {
    return openingOf(
      added,
      edgesBetween(layout, edgesAfter, edgesBefore),
      drawnAfter,
      motion
    );
  }
  const removed = before.nodes.filter((box) => !drawnAfter.has(box.key));
  if (Array.isReadonlyArrayNonEmpty(removed)) {
    return closingOf(
      removed,
      edgesBetween(layout, edgesBefore, edgesAfter),
      motion
    );
  }
  return STILL_BRANCHES;
};

/** `motion` drawn where it ends, so the stylesheet plays it. */
export const runningMotion = (motion: BranchMotion): BranchMotion => {
  if (motion.kind === "still") {
    return motion;
  }
  return { ...motion, phase: "run" };
};

/**
 * The boxes and lines a closing branch in `motion` hides, kept as the same
 * value through the motion's steps, or none.
 */
export const leavingOf = (motion: BranchMotion): LeavingPart =>
  Match.value(motion).pipe(
    Match.discriminatorsExhaustive("kind")({
      moving: ({ leaving }) => leaving,
      still: () => NOTHING_LEAVING,
    })
  );

/**
 * What the map draws over `shown` while `leaving` goes away: `shown`, with
 * the boxes and lines of `leaving` kept until they have, in the order
 * `layout` lists them.
 */
export const drawnMapOf = (
  layout: Layout,
  shown: ShownMap,
  leaving: LeavingPart
): ShownMap => {
  if (Array.isReadonlyArrayEmpty(leaving.nodes)) {
    return shown;
  }
  const keys = new Set([...keysOf(shown), ...keysOf(leaving)]);
  const ids = new Set([...edgeIdsOf(shown), ...edgeIdsOf(leaving)]);
  return {
    branches: shown.branches,
    edges: layout.edges.filter((edge) => ids.has(edge.id)),
    nodes: layout.nodes.filter((box) => keys.has(box.key)),
  };
};

/**
 * Where a box or a line stands in the motion playing: at rest, or moving as
 * `look` says, drawn `shown` or `hidden` with `step` timing the change into
 * that state. A `leaving` one is going away and takes no input.
 */
export type RevealState =
  | { readonly kind: "still" }
  | {
      readonly isLeaving: boolean;
      readonly kind: "moving";
      readonly look: BranchLook;
      readonly phase: "hidden" | "shown";
      readonly step: MotionStep;
    };

/**
 * Where a box and a line stand in each phase of a motion going each way. A
 * closing box starts going away as soon as the motion is set, because the
 * box is drawn shown already and its transition leaves from there, while a
 * closing line is first drawn shown, so its clip has a shape to leave from.
 */
const PHASE_SHOWN = {
  boxes: {
    close: { run: "hidden", set: "hidden" },
    open: { run: "shown", set: "hidden" },
  },
  edges: {
    close: { run: "hidden", set: "shown" },
    open: { run: "shown", set: "hidden" },
  },
} satisfies Record<
  "boxes" | "edges",
  Record<BranchDirection, Record<"set" | "run", "hidden" | "shown">>
>;

const revealOf = (
  motion: BranchMotion,
  part: "boxes" | "edges",
  key: string
): RevealState => {
  if (motion.kind === "still") {
    return { kind: "still" };
  }
  return Option.match(Option.fromNullishOr(motion[part].get(key)), {
    onNone: (): RevealState => ({ kind: "still" }),
    onSome: (step) => ({
      isLeaving: motion.direction === "close",
      kind: "moving",
      look: motion.look,
      phase: PHASE_SHOWN[part][motion.direction][motion.phase],
      step,
    }),
  });
};

/** Where the box keyed `key` stands in `motion`. */
export const boxRevealOf = (motion: BranchMotion, key: string): RevealState =>
  revealOf(motion, "boxes", key);

/**
 * The attributes that draw a box or a line where it stands in a motion: which
 * way it is drawn, how it moves, and the step timing the change, which the
 * map's stylesheet reads, with `style` beside the timing. One at rest takes
 * none.
 */
const revealAttributesOf = (
  reveal: Extract<RevealState, { kind: "moving" }>,
  style: MapCustomStyle
) => {
  const timing: MapCustomStyle = {
    ...style,
    "--branch-reveal-delay": `${reveal.step.delay}ms`,
    "--branch-reveal-duration": `${reveal.step.duration}ms`,
  };
  return {
    "data-branch-look": reveal.look,
    "data-branch-reveal": reveal.phase,
    style: timing,
  };
};

/**
 * The attributes of a box where it stands in a motion, and, for a box going
 * away, those that take it out of the keyboard's order and away from
 * assistive technology at once.
 */
export const boxRevealAttributesOf = (reveal: RevealState) => {
  if (reveal.kind === "still") {
    return {};
  }
  const attributes = revealAttributesOf(reveal, {});
  if (reveal.isLeaving) {
    return { ...attributes, "aria-hidden": true, tabIndex: -1 };
  }
  return attributes;
};

/**
 * How far a line running `distance` along an axis runs towards each side of
 * its box on that axis: the side after its start, or the side before it.
 */
const RUN_TOWARDS = {
  after: (distance: number) => distance,
  before: (distance: number) => -distance,
};

/**
 * The inset of a side of a line's box, where the line runs `distance` along
 * the side's axis: the whole box where the side lies the way the line runs,
 * at least `GROWTH_AXIS_MIN` away, and none otherwise.
 */
const insetOf = (distance: number, side: keyof typeof RUN_TOWARDS): string => {
  if (RUN_TOWARDS[side](distance) >= GROWTH_AXIS_MIN) {
    return "100%";
  }
  return "0";
};

/**
 * The inset of `edge`'s own box that clips away all of it but the end it
 * leaves from. Easing it to no inset draws the line out from the box above
 * along its length, because a line between two points runs close to the
 * diagonal of its box.
 */
const clipFromOf = ({ from, to }: Pick<PlacedEdge, "from" | "to">): string => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  return `inset(${[
    insetOf(dy, "before"),
    insetOf(dx, "after"),
    insetOf(dy, "after"),
    insetOf(dx, "before"),
  ].join(" ")})`;
};

/**
 * The attributes of the strokes of `edge` where it stands in `motion`, with
 * the clip that draws it out from the box above or back into it.
 */
export const edgeRevealAttributesOf = (
  motion: BranchMotion,
  edge: Pick<PlacedEdge, "from" | "id" | "to">
) => {
  const reveal = revealOf(motion, "edges", edge.id);
  if (reveal.kind === "still") {
    return {};
  }
  return revealAttributesOf(reveal, { "--branch-clip-from": clipFromOf(edge) });
};

/**
 * `motion` where it moves one of `boxes`, and the map at rest otherwise, so a
 * layer of boxes the motion leaves alone is handed the same value on each of
 * its steps and is not drawn again.
 */
export const motionAmong = (
  motion: BranchMotion,
  boxes: readonly Pick<PlacedNode, "key">[]
): BranchMotion => {
  if (
    motion.kind === "moving" &&
    boxes.some((placed) => motion.boxes.has(placed.key))
  ) {
    return motion;
  }
  return STILL_BRANCHES;
};
