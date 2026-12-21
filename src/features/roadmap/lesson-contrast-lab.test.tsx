import { fireEvent } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { LessonContrastLab } from "./lesson-contrast-lab.tsx";

/** The ratio line and each criterion's verdict as the material shows them. */
const readResult = (container: HTMLElement) => [
  container.querySelector("[data-lesson-contrast-ratio]")?.textContent,
  Array.from(
    container.querySelectorAll<HTMLElement>(
      "[data-lesson-contrast-criteria] li"
    ),
    (item) => item.dataset.verdict
  ),
];

describe(LessonContrastLab, () => {
  it("should open on a mid grey on white that meets the large-text criterion alone, with each criterion's least ratio, when it is drawn", () => {
    const { container } = render(<LessonContrastLab />);

    expect([
      ...readResult(container),
      Array.from(
        container.querySelectorAll("[data-lesson-contrast-criteria] li"),
        (item) => item.textContent
      ),
    ]).toStrictEqual([
      "コントラスト比 4.47 : 1",
      ["fails", "meets", "fails"],
      [
        "通常の文字 AA（4.5:1 以上）：満たさない",
        "大きな文字 AA（3:1 以上）：満たす",
        "通常の文字 AAA（7:1 以上）：満たさない",
      ],
    ]);
  });

  it("should show a ratio just short of 4.5 as 4.49 with normal-text AA unmet when the reader picks such a pair", () => {
    const { container, getByLabelText } = render(<LessonContrastLab />);

    fireEvent.input(getByLabelText("文字の色"), {
      target: { value: "#158a00" },
    });

    expect(readResult(container)).toStrictEqual([
      "コントラスト比 4.49 : 1",
      ["fails", "meets", "fails"],
    ]);
  });

  it("should show the new ratio and verdicts, and paint the sample in the picked colours, when the reader picks colours", () => {
    const { container, getByLabelText } = render(<LessonContrastLab />);

    fireEvent.input(getByLabelText("文字の色"), {
      target: { value: "#777777" },
    });
    fireEvent.input(getByLabelText("背景の色"), {
      target: { value: "#eeeeee" },
    });
    const sample = container.querySelector<HTMLElement>(
      "[data-lesson-contrast-sample]"
    );

    expect([
      ...readResult(container),
      sample?.style.getPropertyValue("--sample-text"),
      sample?.style.getPropertyValue("--sample-background"),
    ]).toStrictEqual([
      "コントラスト比 3.85 : 1",
      ["fails", "meets", "fails"],
      "#777777",
      "#eeeeee",
    ]);
  });
});
