import { fireEvent, waitFor } from "@testing-library/react";
import { describe, expect, it, onTestFinished, vi } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import type { LessonCode } from "./graph.ts";
import { LessonCodeBlock } from "./lesson-code-block.tsx";

const CODE: LessonCode = {
  description: "1 を画面に出す。",
  kind: "code",
  language: "TypeScript",
  source: "console.log(1);\nconsole.log(2);",
};

/** Give the page a clipboard whose `writeText` is `writeText`, for this test only. */
const stubClipboard = (writeText: (text: string) => Promise<void>) => {
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  onTestFinished(() => {
    vi.unstubAllGlobals();
  });
};

describe(LessonCodeBlock, () => {
  it("should show the code as written with its language and a copy button above it and its description under it when it is drawn", () => {
    const { container } = render(<LessonCodeBlock code={CODE} />);

    expect([
      container.querySelector("pre code")?.textContent,
      container.querySelector("[data-lesson-code-language]")?.textContent,
      container.querySelector("figcaption")?.textContent,
      container.querySelector("[data-lesson-code-copy]")?.textContent,
      container.querySelector("[data-lesson-code-copy]")?.ariaLabel,
    ]).toStrictEqual([
      CODE.source,
      "TypeScript",
      "1 を画面に出す。",
      "コピー",
      "コピー",
    ]);
  });

  it("should copy the code exactly and say so when the clipboard takes it", () => {
    const writeText = vi
      .fn<(text: string) => Promise<void>>()
      .mockResolvedValue();
    stubClipboard(writeText);
    const { container } = render(<LessonCodeBlock code={CODE} />);
    const button = container.querySelector("[data-lesson-code-copy]");

    fireEvent.click(button ?? container);

    return waitFor(() => {
      expect([
        writeText.mock.calls,
        button?.textContent,
        button?.ariaLabel,
      ]).toStrictEqual([[[CODE.source]], "コピーしました", "コピー"]);
    });
  });

  it("should keep saying コピー when the browser refuses the clipboard", () => {
    const writeText = vi
      .fn<(text: string) => Promise<void>>()
      .mockRejectedValue("拒否");
    stubClipboard(writeText);
    const { container } = render(<LessonCodeBlock code={CODE} />);
    const button = container.querySelector("[data-lesson-code-copy]");

    fireEvent.click(button ?? container);

    return waitFor(() => {
      expect([writeText.mock.calls.length, button?.textContent]).toStrictEqual([
        1,
        "コピー",
      ]);
    });
  });
});
