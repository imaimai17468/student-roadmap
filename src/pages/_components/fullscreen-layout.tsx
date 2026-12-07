import type { ReactNode } from "react";
import { Toaster } from "@/shared/ui/sonner";
import { TooltipProvider } from "@/shared/ui/tooltip";
import { ThemeProvider } from "./theme-provider.tsx";
import "@/styles.css";

/**
 * The layout for a page that draws over the whole browser window, such as the
 * roadmap map, which brings its own heading and controls in place of the
 * site header.
 */
export const FullscreenLayout = ({
  children,
}: {
  readonly children: ReactNode;
}) => (
  <ThemeProvider
    attribute="class"
    defaultTheme="light"
    disableTransitionOnChange
    enableSystem={false}
  >
    <TooltipProvider>
      <main className="antialiased">{children}</main>
      <Toaster position="top-center" richColors />
    </TooltipProvider>
  </ThemeProvider>
);
