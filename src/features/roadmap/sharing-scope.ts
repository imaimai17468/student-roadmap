/**
 * How the customer's and the administrator's sign-up forms are shared: the
 * whole form as one component both use, or each form on its own with only
 * its input fields shared.
 */
export type SharingPlan = "whole-form" | "fields-only";

/**
 * The change the reader applies to the forms: none yet, a field for approval
 * that only the administrator's form needs, or a fix to the input field both
 * forms are built from.
 */
export type SharingChange = "none" | "approval" | "field-fix";

/**
 * What a change asks of one form: nothing, a change to it, a check that a
 * change made for the other form leaves it working, or a fix that reaches it
 * through the shared input field.
 */
export type FormImpact = "none" | "change" | "check" | "fix";

/** What the material says about a change under a plan, by the words it shows. */
export type SharingSummary =
  | "idle"
  | "approval-whole-form"
  | "approval-fields-only"
  | "field-fix";

/** How far a change reaches under a plan: what it asks of each form, whether the administrator's form shows the approval field, and what the material says about it. */
export interface SharingScope {
  readonly admin: FormImpact;
  readonly customer: FormImpact;
  readonly hasApprovalField: boolean;
  readonly summary: SharingSummary;
}

const UNCHANGED: SharingScope = {
  admin: "none",
  customer: "none",
  hasApprovalField: false,
  summary: "idle",
};

const FIELD_FIX: SharingScope = {
  admin: "fix",
  customer: "fix",
  hasApprovalField: false,
  summary: "field-fix",
};

/**
 * The reach of each change under each plan. Approval for the administrator
 * alone changes the shared form under the whole-form plan, so the customer's
 * form needs checking, and changes the administrator's form alone under the
 * fields-only plan. A fix to the input field reaches both forms under either
 * plan, because both plans share the field.
 */
const SCOPES = {
  "fields-only": {
    approval: {
      admin: "change",
      customer: "none",
      hasApprovalField: true,
      summary: "approval-fields-only",
    },
    "field-fix": FIELD_FIX,
    none: UNCHANGED,
  },
  "whole-form": {
    approval: {
      admin: "change",
      customer: "check",
      hasApprovalField: true,
      summary: "approval-whole-form",
    },
    "field-fix": FIELD_FIX,
    none: UNCHANGED,
  },
} satisfies Record<SharingPlan, Record<SharingChange, SharingScope>>;

/** How far `change` reaches when the forms are shared as `plan` says. */
export const scopeOf = (
  plan: SharingPlan,
  change: SharingChange
): SharingScope => SCOPES[plan][change];

/**
 * The change applied once the reader presses `pressed` while `current` is
 * applied: pressing the applied change again takes it back off.
 */
export const pressChange = (
  current: SharingChange,
  pressed: SharingChange
): SharingChange => {
  if (current === pressed) {
    return "none";
  }
  return pressed;
};
