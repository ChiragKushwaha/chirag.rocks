// Plain-text robots.txt so we can declare Content Signals
// (https://contentsignals.org), which Next's robots() helper can't emit.
const ROBOTS = `# Content use preferences for this site:
#   search   = may be indexed and shown in search results
#   ai-input = may be used to answer questions in AI assistants (with a link)
#   ai-train = may NOT be used to train or fine-tune AI models
Content-Signal: search=yes, ai-input=yes, ai-train=no

User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

Sitemap: https://chirag.rocks/sitemap.xml
`;

export const dynamic = "force-static";

export function GET() {
  return new Response(ROBOTS, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
