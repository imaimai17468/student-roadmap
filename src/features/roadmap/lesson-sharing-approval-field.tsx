import { SHARING_COPY } from "./roadmap-ui.content.ts";

/** The approval field a change adds to a form of the sharing material, drawn rather than real like the form's other fields. */
export const LessonSharingApprovalField = () => (
  <div className="flex items-center gap-2" data-sharing-approval="">
    <span aria-hidden="true" data-sharing-check="" />
    <span className="text-sm">{SHARING_COPY.approvalField}</span>
  </div>
);
