import { BreadcrumbTrail } from "./breadcrumb-trail.tsx";
import type { BreadcrumbTrailProps } from "./breadcrumb-trail.tsx";

/** The trail at the top of the map down to the open box, fitted afresh for each box. */
export const MapBreadcrumb = (props: BreadcrumbTrailProps) => (
  <BreadcrumbTrail key={props.current.key} {...props} />
);
