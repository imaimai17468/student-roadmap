import { describe, expect, it } from "vite-plus/test";
import type { SharingPlan } from "./sharing-scope.ts";
import { pressChange, scopeOf } from "./sharing-scope.ts";

describe(scopeOf, () => {
  it.each<SharingPlan>(["whole-form", "fields-only"])(
    "should ask nothing of either form and show no approval field when no change is applied under %s",
    (plan) => {
      expect(scopeOf(plan, "none")).toStrictEqual({
        admin: "none",
        customer: "none",
        hasApprovalField: false,
        summary: "idle",
      });
    }
  );

  it("should change the administrator's form and ask for the customer's to be checked when approval is added with the whole form shared", () => {
    expect(scopeOf("whole-form", "approval")).toStrictEqual({
      admin: "change",
      customer: "check",
      hasApprovalField: true,
      summary: "approval-whole-form",
    });
  });

  it("should change the administrator's form alone when approval is added with only the fields shared", () => {
    expect(scopeOf("fields-only", "approval")).toStrictEqual({
      admin: "change",
      customer: "none",
      hasApprovalField: true,
      summary: "approval-fields-only",
    });
  });

  it.each<SharingPlan>(["whole-form", "fields-only"])(
    "should reach both forms with the fix when the shared field is fixed under %s",
    (plan) => {
      expect(scopeOf(plan, "field-fix")).toStrictEqual({
        admin: "fix",
        customer: "fix",
        hasApprovalField: false,
        summary: "field-fix",
      });
    }
  );
});

describe(pressChange, () => {
  it("should apply the pressed change when another change or none is applied", () => {
    expect([
      pressChange("none", "approval"),
      pressChange("approval", "field-fix"),
    ]).toStrictEqual(["approval", "field-fix"]);
  });

  it("should take the change off when the applied change is pressed again", () => {
    expect(pressChange("field-fix", "field-fix")).toBe("none");
  });
});
