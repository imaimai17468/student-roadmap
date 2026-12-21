/** The file the drawing of the diagram named `name` is kept in, beside the lessons. */
export const diagramFileName = (name: string): string => `${name}.diagram.json`;

/** The id the drawing of the diagram named `name` is drawn under, which prefixes every id inside it. */
export const diagramSvgId = (name: string): string => `diagram-${name}`;
