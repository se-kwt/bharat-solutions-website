import {
  LOGO_VIEWBOX,
  MARK_PATH,
  MARK_ROTATE,
  MARK_VIEWBOX,
  WORDMARK_BHARAT,
  WORDMARK_SOLUTIONS,
} from "./logo-paths";

const ORANGE = "#e95c14";

/**
 * Bharat Solutions logo. Navy parts follow `currentColor`
 * (navy in light theme, white in dark), the orange half stays brand orange.
 */
export function Logo({ className, title = "Bharat Solutions" }: { className?: string; title?: string }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} role="img" aria-label={title} className={className}>
      <path fill="currentColor" d={MARK_PATH} />
      <path fill={ORANGE} d={MARK_PATH} transform={MARK_ROTATE} />
      <path fill="currentColor" d={WORDMARK_BHARAT} />
      <path fill="currentColor" fillOpacity={0.75} d={WORDMARK_SOLUTIONS} />
    </svg>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox={MARK_VIEWBOX} aria-hidden="true" focusable="false" className={className}>
      <path fill="currentColor" d={MARK_PATH} />
      <path fill={ORANGE} d={MARK_PATH} transform={MARK_ROTATE} />
    </svg>
  );
}
