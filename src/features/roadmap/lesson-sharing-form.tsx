import type { ReactNode } from "react";
import { SHARING_COPY } from "./roadmap-ui.content.ts";
import type { FormImpact } from "./sharing-scope.ts";

export interface LessonSharingFormProps {
  /** What the form is built from under the plan the reader chose. */
  readonly build: string;
  /** The fields a change adds to this form alone, under the ones both forms have. */
  readonly children?: ReactNode;
  readonly impact: FormImpact;
  readonly title: string;
}

/**
 * One of the two forms of the sharing material as the reader would see it,
 * with what it is built from and what the change asks of it. The fields are
 * drawn rather than real, so they take no focus and no input. The fields
 * take the height left over, so the submit control of each form sits at its
 * bottom when the two stand side by side at different lengths.
 */
export const LessonSharingForm = ({
  build,
  children,
  impact,
  title,
}: LessonSharingFormProps) => (
  <section
    className="flex flex-col gap-3 rounded-lg bg-background p-4"
    data-impact={impact}
    data-sharing-form=""
  >
    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
      <div className="grid gap-0.5">
        <h3 className="font-bold">{title}</h3>
        <p className="text-sm text-muted-foreground">{build}</p>
      </div>
      <p className="text-sm font-bold" data-sharing-impact="">
        {SHARING_COPY.impact[impact]}
      </p>
    </div>
    <div className="grid grow content-start gap-2">
      {[SHARING_COPY.name, SHARING_COPY.email].map((label) => (
        <div className="grid gap-1" key={label}>
          <span className="text-sm">{label}</span>
          <span aria-hidden="true" data-sharing-field="" />
        </div>
      ))}
      {children}
    </div>
    <span className="self-start rounded-md bg-muted px-3 py-1 text-sm">
      {SHARING_COPY.submit}
    </span>
  </section>
);
