interface JsonLdProps {
  data: Record<string, unknown>;
}

/** Server-safe script tag helper for structured data graphs. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
