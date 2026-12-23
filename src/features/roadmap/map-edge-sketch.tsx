/** Every line of the map as the one path `path`, dashed as a line from an item not done yet is. */
export const MapEdgeSketch = ({ path }: { readonly path: string }) => (
  <path
    d={path}
    data-active={false}
    data-edge-coat="ink"
    data-look="dashed"
    data-map-edge="sketch"
  />
);
