import { waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vite-plus/test";
import type { CopyState } from "./code-copy.ts";
import { copyToClipboard } from "./code-copy.ts";

describe(copyToClipboard, () => {
  it("should put the text on the clipboard and settle on copied when the clipboard takes it", () => {
    const writeText = vi
      .fn<(text: string) => Promise<void>>()
      .mockResolvedValue();
    const settle = vi.fn<(state: CopyState) => void>();

    copyToClipboard({ clipboard: { writeText } }, "log(1)", settle);

    return waitFor(() => {
      expect([writeText.mock.calls, settle.mock.calls]).toStrictEqual([
        [["log(1)"]],
        [["copied"]],
      ]);
    });
  });

  it("should settle on ready again when the browser refuses the clipboard", () => {
    const settle = vi.fn<(state: CopyState) => void>();

    copyToClipboard(
      {
        clipboard: {
          writeText: vi
            .fn<(text: string) => Promise<void>>()
            .mockRejectedValue("拒否"),
        },
      },
      "log(1)",
      settle
    );

    return waitFor(() => {
      expect(settle.mock.calls).toStrictEqual([["ready"]]);
    });
  });

  it("should settle on ready at once when the page has no clipboard", () => {
    const settle = vi.fn<(state: CopyState) => void>();

    copyToClipboard({}, "log(1)", settle);

    expect(settle.mock.calls).toStrictEqual([["ready"]]);
  });
});
