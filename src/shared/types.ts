export type Strategy = 'id' | 'data-attr' | 'attribute' | 'text' | 'class' | 'optimized' | 'absolute';

export interface XPathVariant {
  xpath: string;
  strategy: Strategy;
  matchCount: number;
  /** matchCount stopped at MAX_RESULTS; the real count is higher. */
  truncated?: boolean;
  label: string;
}

export interface SerializedNode {
  tag: string;
  attrs: [string, string][];
  text: string;
  children: number;
  descendants: number;
  childNodes?: SerializedNode[];
}

export interface XPathEvaluationResult {
  nodes: SerializedNode[];
  count: number;
  error: string | null;
  truncated: boolean;
}

export interface TabState {
  pickerActive: boolean;
  lastInput: string;
  lastVariants: XPathVariant[];
}

export type HighlightChannel = 'picker' | 'matches' | 'preview';
