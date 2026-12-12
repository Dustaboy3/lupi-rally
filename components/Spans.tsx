import type { Span } from "@/lib/types";

export function Spans({ spans }: { spans: Span[] }) {
  return spans.map((span, index) =>
    span.href ? (
      <a key={index} href={span.href} target="_blank" rel="noopener noreferrer">
        {span.text}
      </a>
    ) : (
      <span key={index}>{span.text}</span>
    ),
  );
}
