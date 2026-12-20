import { fireEvent } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, onTestFinished } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { LessonView } from "./lesson-view.tsx";

const noop = () => {};

describe(LessonView, () => {
  it("should stay on a diagram when the reader clicks on its drawing, and move on only from 「次へ」", () => {
    // jsdom lays nothing out, so it gives an element no `scrollTo`, which the
    // view calls to show each new line from its top.
    Object.defineProperty(Element.prototype, "scrollTo", {
      configurable: true,
      value: noop,
    });
    onTestFinished(() => {
      Reflect.deleteProperty(Element.prototype, "scrollTo");
    });
    const { container, getByRole } = render(
      <LessonView
        currentMotion={() => "instant"}
        lines={[
          {
            description: "図の説明：料金計算がデータベースに依存している。",
            kind: "mermaid",
            // No drawing carries this name, so the box the drawing sits in
            // renders at once, empty, with nothing to load.
            name: "no-drawing",
            source: "flowchart LR\n    a --> b",
          },
          "次の段落",
        ]}
        nextButtonRef={createRef()}
        onComplete={noop}
        onLeave={noop}
        previousButtonRef={createRef()}
        title="レイヤーと依存性逆転"
      />
    );
    const shownLine = () =>
      container.querySelector(
        "[data-lesson-line] figcaption, [data-lesson-line] .sr-only"
      )?.textContent;
    const drawing = container.querySelector("[data-lesson-diagram]");

    fireEvent.click(drawing ?? container);
    const afterDrawingClick = shownLine();
    fireEvent.click(getByRole("button", { name: "次へ" }));

    expect([drawing?.tagName, afterDrawingClick, shownLine()]).toStrictEqual([
      "DIV",
      "図の説明：料金計算がデータベースに依存している。",
      "次の段落",
    ]);
  });
});
