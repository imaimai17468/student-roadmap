import { useState } from "react";
import { LessonSharingApprovalField } from "./lesson-sharing-approval-field.tsx";
import { LessonSharingChoices } from "./lesson-sharing-choices.tsx";
import { LessonSharingForm } from "./lesson-sharing-form.tsx";
import { SHARING_COPY } from "./roadmap-ui.content.ts";
import type { SharingChange, SharingPlan } from "./sharing-scope.ts";
import { pressChange, scopeOf } from "./sharing-scope.ts";

/** Each plan the material offers, by its label, in the order it lists them. */
const PLANS = [
  ["whole-form", SHARING_COPY.wholeForm],
  ["fields-only", SHARING_COPY.fieldsOnly],
] satisfies readonly (readonly [SharingPlan, string])[];

/** Each change the material offers, by its label, in the order it lists them. */
const CHANGES = [
  ["approval", SHARING_COPY.approval],
  ["field-fix", SHARING_COPY.fieldFix],
] satisfies readonly (readonly [SharingChange, string])[];

/** What each form is built from under each plan. */
const BUILD_OF_PLAN = {
  "fields-only": SHARING_COPY.fieldsOnlyBuild,
  "whole-form": SHARING_COPY.wholeFormBuild,
} satisfies Record<SharingPlan, string>;

/**
 * A material for weighing what to share: the customer's and the
 * administrator's sign-up forms start out looking the same, the reader
 * chooses whether the whole form is shared or only its input fields, then
 * applies a change and sees which forms it changes, which it asks to check,
 * and which a fix reaches. Pressing the applied change again takes it off.
 * What the change comes to is written right under the buttons that apply
 * it, above the forms, where assistive technology reads it out as it
 * changes.
 */
export const LessonSharingLab = () => {
  const [plan, setPlan] = useState<SharingPlan>("whole-form");
  const [change, setChange] = useState<SharingChange>("none");
  const scope = scopeOf(plan, change);
  return (
    <div className="grid gap-4" data-lesson-sharing="">
      <LessonSharingChoices
        legend={SHARING_COPY.planLegend}
        onValueChange={setPlan}
        options={PLANS}
        value={plan}
      />
      <LessonSharingChoices
        legend={SHARING_COPY.changeLegend}
        onValueChange={(pressed) => {
          setChange((current) => pressChange(current, pressed));
        }}
        options={CHANGES}
        value={change}
      />
      <output className="font-medium" data-sharing-summary="">
        {SHARING_COPY.summary[scope.summary]}
      </output>
      <div className="grid gap-4" data-sharing-forms="">
        <LessonSharingForm
          build={BUILD_OF_PLAN[plan]}
          impact={scope.customer}
          title={SHARING_COPY.customer}
        />
        <LessonSharingForm
          build={BUILD_OF_PLAN[plan]}
          impact={scope.admin}
          title={SHARING_COPY.admin}
        >
          {scope.hasApprovalField && <LessonSharingApprovalField />}
        </LessonSharingForm>
      </div>
    </div>
  );
};
