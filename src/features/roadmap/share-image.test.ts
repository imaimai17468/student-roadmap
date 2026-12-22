import { describe, expect, it } from "@effect/vitest";
import { Effect } from "effect";
import { vi } from "vite-plus/test";
import { DriverFailed } from "@/shared/testing/defect";
import {
  canSendImage,
  loadShareImage,
  releaseShareImage,
  sendImage,
} from "./share-image.ts";
import type { ShareImage } from "./share-image.ts";

const imageServed = (answer: () => Promise<Response>) => {
  const request = vi.fn<(path: string) => Promise<Response>>(answer);
  const image = loadShareImage(
    { addressOf: (file) => `blob:${file.name}`, request },
    "/og/items/start/1",
    "start-1.png"
  );
  return { image, request };
};

const answering = (type: string) =>
  vi
    .fn<() => Promise<Response>>()
    .mockResolvedValue(
      new Response("drawn", { headers: { "Content-Type": type } })
    );

describe(loadShareImage, () => {
  it.effect(
    "should hand back the picture as a named PNG file when it was drawn",
    () =>
      Effect.gen(function* () {
        const { image, request } = imageServed(answering("image/png"));
        const loaded = yield* Effect.promise(() => image);

        expect({ asked: request.mock.calls, loaded }).toMatchObject({
          asked: [["/og/items/start/1"]],
          loaded: {
            file: { name: "start-1.png", size: 5, type: "image/png" },
            kind: "ready",
            url: "blob:start-1.png",
          },
        });
      })
  );

  it.effect("should have no picture when the answer is an error page", () =>
    Effect.gen(function* () {
      const { image } = imageServed(answering("text/html"));

      expect(yield* Effect.promise(() => image)).toStrictEqual({
        kind: "failed",
      });
    })
  );

  it.effect("should have no picture when the request fails", () =>
    Effect.gen(function* () {
      const { image } = imageServed(
        vi
          .fn<() => Promise<Response>>()
          .mockRejectedValue(DriverFailed.make({ message: "offline" }))
      );

      expect(yield* Effect.promise(() => image)).toStrictEqual({
        kind: "failed",
      });
    })
  );
});

const settledTo = (image: ShareImage) =>
  vi.fn<() => Promise<ShareImage>>().mockResolvedValue(image)();

describe(releaseShareImage, () => {
  it.effect(
    "should let go of the picture's address alone when it has loaded",
    () =>
      Effect.gen(function* () {
        const release = vi.fn<(url: string) => void>();
        releaseShareImage(settledTo({ kind: "failed" }), release);
        releaseShareImage(
          settledTo({
            file: new File([], "start-1.png"),
            kind: "ready",
            url: "blob:start-1.png",
          }),
          release
        );
        yield* Effect.promise(() =>
          vi.waitFor(() => {
            expect(release.mock.calls).toStrictEqual([["blob:start-1.png"]]);
          })
        );
      })
  );
});

const SAMPLE = new File([], "slide.png", { type: "image/png" });

describe(canSendImage, () => {
  it.each([
    [
      "the browser takes such a picture",
      { canShare: ({ files }: ShareData) => files?.[0] === SAMPLE },
      true,
    ],
    ["the browser takes no file", { canShare: () => false }, false],
    ["the browser cannot send at all", {}, false],
  ])("should tell whether to offer it when %s", (_label, host, offered) => {
    expect(canSendImage(host, SAMPLE)).toBe(offered);
  });
});

describe(sendImage, () => {
  it("should hand over what is shared when the reader closes the picker without an app", () => {
    const share = vi
      .fn<Navigator["share"]>()
      .mockRejectedValue(new DOMException("closed", "AbortError"));
    sendImage({ share }, { title: "はじめに" });

    expect(share.mock.calls).toStrictEqual([[{ title: "はじめに" }]]);
  });
});
