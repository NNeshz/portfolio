import type { APIRoute } from "astro";

// Everyone is welcome to crawl and index the site, AI assistants included.
const aiCrawlers = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", // OpenAI
  "ClaudeBot", "anthropic-ai", "Claude-Web", // Anthropic
  "PerplexityBot", "Perplexity-User", // Perplexity
  "Google-Extended", // Google (Gemini / AI Overviews)
  "Applebot-Extended", // Apple Intelligence
  "bingbot", // Microsoft / Bing
  "CCBot", // Common Crawl
];

export const GET: APIRoute = ({ site }) => {
  const lines = [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${new URL("sitemap-index.xml", site)}`,
    "",
    ...aiCrawlers.flatMap((bot) => [`User-agent: ${bot}`, "Allow: /", ""]),
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
