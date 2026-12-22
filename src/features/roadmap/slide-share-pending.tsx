import { Button } from "@/shared/ui/button";

/** A button that needs the slide's picture, before it has come or where it could not be had. */
export const SlideSharePending = ({ label }: { readonly label: string }) => (
  <Button disabled variant="outline">
    {label}
  </Button>
);
