import { Option } from "effect";
import { onTestFinished, vi } from "vite-plus/test";

/**
 * Stands in for the browser's `ResizeObserver`, which jsdom lacks, and hands
 * back `resize`, which reports a change in size of `target` to the observers
 * watching it, or to every observer still connected where it names none, and
 * answers how many it reached.
 */
export const watchResizes = () => {
  const watched = new Map<() => void, Set<Element>>();
  class ResizeObserverDouble implements ResizeObserver {
    readonly #report: () => void;
    constructor(report: () => void) {
      this.#report = report;
    }
    observe = (target: Element) => {
      const targets = watched.get(this.#report) ?? new Set();
      watched.set(this.#report, targets.add(target));
    };
    unobserve = (target: Element) => {
      watched.get(this.#report)?.delete(target);
    };
    disconnect = () => {
      watched.delete(this.#report);
    };
  }
  vi.stubGlobal("ResizeObserver", ResizeObserverDouble);
  onTestFinished(() => {
    vi.unstubAllGlobals();
  });
  return {
    resize: (target?: Element) => {
      const isWatched = (targets: ReadonlySet<Element>) =>
        Option.fromNullishOr(target).pipe(
          Option.match({
            onNone: () => true,
            onSome: (changed) => targets.has(changed),
          })
        );
      return [...watched].flatMap(([report, targets]) => {
        if (!isWatched(targets)) {
          return [];
        }
        report();
        return [report];
      }).length;
    },
  };
};
