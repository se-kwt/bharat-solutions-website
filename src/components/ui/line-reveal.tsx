import { Fragment } from "react";

type Segment = { text: string; className?: string };

/**
 * Splits heading text into word masks so it can rise line by line
 * (Clinia "headline by lines" motion). The observer groups the words
 * into visual lines at run time, so wrapping at any width stays correct.
 * The words stay real text (separated by real spaces), so screen readers,
 * search engines and copy-paste see the heading exactly as written.
 */
export function LineReveal({ segments }: { segments: Segment[] }) {
  const words = segments.flatMap((s) =>
    s.text
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => ({ w, className: s.className })),
  );
  return (
    <>
      {words.map(({ w, className }, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="clinia-line">
            <span className={className}>{w}</span>
          </span>
        </Fragment>
      ))}
    </>
  );
}
