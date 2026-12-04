interface JsonLdProps {
  id?: string;
  data: Record<string, unknown>;
}

/** Renders JSON-LD directly in SSR HTML so search and AI crawlers read it without JS. */
export function JsonLd({ id, data }: JsonLdProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
