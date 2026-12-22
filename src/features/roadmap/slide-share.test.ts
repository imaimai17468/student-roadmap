import { describe, expect, it } from "@effect/vitest";
import { Effect } from "effect";
import { vi } from "vite-plus/test";
import {
  endSlideShare,
  NO_SLIDE_SHARE,
  startSlideShare,
} from "./slide-share.ts";

const startSharing = (canShare: boolean) => {
  const request = vi
    .fn<(path: string) => Promise<Response>>()
    .mockResolvedValue(
      new Response("drawn", { headers: { "Content-Type": "image/png" } })
    );
  const share = startSlideShare(
    { id: "start", place: 2, title: "はじめに", total: 10 },
    {
      addressOf: (file) => `blob:${file.name}`,
      request,
      sample: () => new File([], "slide.png"),
      sendsTo: () => ({ canShare: () => canShare }),
    }
  );
  return { request, share };
};

describe(startSlideShare, () => {
  it("should name the slide and its address and ask for its picture once when the reader shares it", () => {
    const { request, share } = startSharing(true);

    expect({ asked: request.mock.calls, share }).toMatchObject({
      asked: [["/og/items/start/2"]],
      share: {
        canSend: true,
        kind: "open",
        path: "/items/start/2",
        title: "はじめに（2 / 10）",
      },
    });
  });
});

describe(endSlideShare, () => {
  it.effect(
    "should close and let go of the picture when the dialog is put away",
    () =>
      Effect.gen(function* () {
        const release = vi.fn<(url: string) => void>();
        const ended = endSlideShare(startSharing(false).share, release);
        yield* Effect.promise(() =>
          vi.waitFor(() => {
            expect({ ended, released: release.mock.calls }).toStrictEqual({
              ended: NO_SLIDE_SHARE,
              released: [["blob:start-2.png"]],
            });
          })
        );
      })
  );

  it("should stay closed when nothing is shared", () => {
    expect(
      endSlideShare(NO_SLIDE_SHARE, vi.fn<(url: string) => void>())
    ).toStrictEqual({ kind: "closed" });
  });
});
