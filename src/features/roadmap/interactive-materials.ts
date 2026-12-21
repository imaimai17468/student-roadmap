import type { ComponentType } from "react";
import type { InteractiveName } from "./graph.ts";
import { LessonContrastLab } from "./lesson-contrast-lab.tsx";

/**
 * The component each material a lesson can name is drawn with. A lesson
 * names a material and never supplies code, so a material is added here, in
 * the app, rather than in a lesson.
 */
export const INTERACTIVE_MATERIALS = {
  contrast: LessonContrastLab,
} satisfies Record<InteractiveName, ComponentType>;
