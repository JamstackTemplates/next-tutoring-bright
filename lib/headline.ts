export interface HighlightedHeadline {
  before: string;
  highlight: string;
  after: string;
}

/**
 * Splits a single hero headline string so one key word receives the pencil highlight.
 * Highlights the second word (excluding trailing punctuation), or the only word if single-word.
 */
export function splitHeadlineHighlight(headline: string): HighlightedHeadline {
  const trimmed = headline.trim();
  if (!trimmed) return { before: '', highlight: '', after: '' };

  const matches = [...trimmed.matchAll(/\S+/g)];
  const target = matches.length >= 2 ? matches[1] : matches[0];
  const token = target[0];
  const start = target.index ?? 0;

  const coreMatch = /^([^A-Za-z0-9\u00C0-\u024F]*)(.+?)([^A-Za-z0-9\u00C0-\u024F]*)$/.exec(token);
  const lead = coreMatch ? coreMatch[1] : '';
  const word = coreMatch ? coreMatch[2] : token;
  const trail = coreMatch ? coreMatch[3] : '';

  return {
    before: trimmed.slice(0, start) + lead,
    highlight: word,
    after: trail + trimmed.slice(start + token.length),
  };
}
