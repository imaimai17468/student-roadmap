import { fireEvent } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import { render } from "@/shared/testing/render";
import { LessonSharingLab } from "./lesson-sharing-lab.tsx";

/**
 * What the material shows: the pressed buttons, each form's title, what it
 * is built from, what the change asks of it and whether it shows the
 * approval field, and the summary above the forms.
 */
const readMaterial = (container: HTMLElement) => ({
  forms: Array.from(
    container.querySelectorAll<HTMLElement>("[data-sharing-form]"),
    (form) => ({
      build: form.querySelector("h3 + p")?.textContent,
      hasApprovalField: form.querySelector("[data-sharing-approval]") !== null,
      impact: form.dataset.impact,
      impactText: form.querySelector("[data-sharing-impact]")?.textContent,
      title: form.querySelector("h3")?.textContent,
    })
  ),
  pressed: Array.from(
    container.querySelectorAll("[aria-pressed='true']"),
    (button) => button.textContent
  ),
  summary: container.querySelector("[data-sharing-summary]")?.textContent,
});

describe(LessonSharingLab, () => {
  it("should open on the whole form shared with no change applied, both forms alike and nothing asked of them, when it is drawn", () => {
    const { container } = render(<LessonSharingLab />);

    expect(readMaterial(container)).toStrictEqual({
      forms: [
        {
          build: "共通フォーム",
          hasApprovalField: false,
          impact: "none",
          impactText: "",
          title: "顧客登録フォーム",
        },
        {
          build: "共通フォーム",
          hasApprovalField: false,
          impact: "none",
          impactText: "",
          title: "管理者登録フォーム",
        },
      ],
      pressed: ["フォーム全体を共通化"],
      summary: "変更を選ぶと、変更が及ぶ範囲が示される。",
    });
  });

  it("should change the administrator's form, ask for the customer's to be checked and say so, when approval is added with the whole form shared", () => {
    const { container, getByRole } = render(<LessonSharingLab />);

    fireEvent.click(
      getByRole("button", { name: "管理者側だけ承認欄が必要になった" })
    );

    expect(readMaterial(container)).toStrictEqual({
      forms: [
        {
          build: "共通フォーム",
          hasApprovalField: false,
          impact: "check",
          impactText: "影響を確認する",
          title: "顧客登録フォーム",
        },
        {
          build: "共通フォーム",
          hasApprovalField: true,
          impact: "change",
          impactText: "変更する",
          title: "管理者登録フォーム",
        },
      ],
      pressed: ["フォーム全体を共通化", "管理者側だけ承認欄が必要になった"],
      summary:
        "共通フォームの変更と顧客側への影響確認が必要（条件分岐やPropsで分けられる）。",
    });
  });

  it("should keep the change applied and leave the customer's form alone when the reader switches to sharing only the fields", () => {
    const { container, getByRole } = render(<LessonSharingLab />);

    fireEvent.click(
      getByRole("button", { name: "管理者側だけ承認欄が必要になった" })
    );
    fireEvent.click(
      getByRole("button", { name: "フォームを分離し、入力欄だけを共通化" })
    );

    expect(readMaterial(container)).toStrictEqual({
      forms: [
        {
          build: "個別のフォーム ＋ 共通の入力欄",
          hasApprovalField: false,
          impact: "none",
          impactText: "",
          title: "顧客登録フォーム",
        },
        {
          build: "個別のフォーム ＋ 共通の入力欄",
          hasApprovalField: true,
          impact: "change",
          impactText: "変更する",
          title: "管理者登録フォーム",
        },
      ],
      pressed: [
        "フォームを分離し、入力欄だけを共通化",
        "管理者側だけ承認欄が必要になった",
      ],
      summary: "管理者フォームを変更すればよい。",
    });
  });

  it("should reach both forms with the fix in place of approval when the reader presses the field fix after approval", () => {
    const { container, getByRole } = render(<LessonSharingLab />);

    fireEvent.click(
      getByRole("button", { name: "管理者側だけ承認欄が必要になった" })
    );
    fireEvent.click(getByRole("button", { name: "入力欄共通の不具合を直す" }));
    const material = readMaterial(container);

    expect([
      material.forms.map((form) => [
        form.impact,
        form.impactText,
        form.hasApprovalField,
      ]),
      material.pressed,
      material.summary,
    ]).toStrictEqual([
      [
        ["fix", "修正が届く", false],
        ["fix", "修正が届く", false],
      ],
      ["フォーム全体を共通化", "入力欄共通の不具合を直す"],
      "基礎要素を共通化している両案で修正を共有できる。",
    ]);
  });

  it("should take the change back off when the reader presses the applied change again", () => {
    const { container, getByRole } = render(<LessonSharingLab />);
    const fix = getByRole("button", { name: "入力欄共通の不具合を直す" });

    fireEvent.click(fix);
    fireEvent.click(fix);
    const material = readMaterial(container);

    expect([
      material.forms.map((form) => form.impact),
      material.pressed,
      material.summary,
    ]).toStrictEqual([
      ["none", "none"],
      ["フォーム全体を共通化"],
      "変更を選ぶと、変更が及ぶ範囲が示される。",
    ]);
  });
});
