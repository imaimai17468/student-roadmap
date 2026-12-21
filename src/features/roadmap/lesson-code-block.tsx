import { useState } from "react";
import { cn } from "@/shared/lib/utils";
import type { CopyState } from "./code-copy.ts";
import { copyToClipboard } from "./code-copy.ts";
import type { LessonCode } from "./graph.ts";
import { LESSON_LINE_CONTROL } from "./lesson-control.tuning.ts";
import { LESSON_COPY } from "./roadmap-ui.content.ts";

/** What the copy button says in each state. */
const COPY_LABEL = {
  copied: LESSON_COPY.copiedCode,
  ready: LESSON_COPY.copyCode,
} satisfies Record<CopyState, string>;

export interface LessonCodeBlockProps {
  readonly code: LessonCode;
}

/**
 * Code in a lesson, set in monospace exactly as written, with the language it
 * is written in and a button that copies it above it, and the description of
 * what it does under it. A line longer than the card scrolls sideways in its
 * own box. The button shows it copied once the clipboard took the code, and
 * stays as it was where the browser refused. Its name stays コピー, because
 * the line is a live region read whole, and a changing name would have a
 * screen reader read the whole code again.
 */
export const LessonCodeBlock = ({ code }: LessonCodeBlockProps) => {
  const [copyState, setCopyState] = useState<CopyState>("ready");
  const copy = () => {
    copyToClipboard(navigator, code.source, setCopyState);
  };
  return (
    <figure className="grid gap-2" data-lesson-code="">
      <div className="flex items-center justify-between gap-3">
        <span
          className="text-sm tracking-wider text-muted-foreground"
          data-lesson-code-language=""
        >
          {code.language}
        </span>
        <button
          aria-label={LESSON_COPY.copyCode}
          className={cn(LESSON_LINE_CONTROL, "text-foreground")}
          data-lesson-code-copy=""
          onClick={copy}
          type="button"
        >
          <span aria-hidden="true">{COPY_LABEL[copyState]}</span>
        </button>
      </div>
      <pre
        className="overflow-x-auto rounded-lg bg-muted p-4"
        data-lesson-code-source=""
      >
        <code>{code.source}</code>
      </pre>
      <figcaption className="text-muted-foreground">
        {code.description}
      </figcaption>
    </figure>
  );
};
