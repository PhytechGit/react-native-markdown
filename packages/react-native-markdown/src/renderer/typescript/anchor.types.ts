export interface ScrollableElement {
  scrollIntoView: (options: { behavior: 'smooth'; block: 'start' }) => void;
}

export interface AnchorDocument {
  getElementById: (id: string) => ScrollableElement | null;
}

export interface AnchorGlobal {
  document?: AnchorDocument;
}
