import { START_GUIDE_COPY } from "./start-guide.content.ts";

/**
 * Points at the button that opens the guide to where to start. The
 * live region stays in the page while it says nothing, so a screen reader
 * hears the hint when it comes.
 */
export const StartGuideHint = ({ isShown }: { readonly isShown: boolean }) => (
  <output className="pointer-events-none absolute inset-0">
    {isShown && (
      <span
        className="block rounded-xl border bg-card px-3 py-2 text-sm leading-relaxed break-keep text-card-foreground"
        data-start-guide-hint=""
      >
        {START_GUIDE_COPY.hint}
      </span>
    )}
  </output>
);
