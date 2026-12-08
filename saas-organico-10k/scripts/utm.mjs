#!/usr/bin/env node
// Gera link com UTM no padrão da skill saas-organico-10k.
// Uso: node utm.mjs <url> <source> <medium> <campaign> [content]
const [url, source, medium, campaign, content] = process.argv.slice(2);
if (!url || !source || !medium || !campaign) {
  console.error("Uso: node utm.mjs <url> <source> <medium> <campaign> [content]");
  process.exit(1);
}
const limpa = (s) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim().replace(/[^a-z0-9._-]+/g, "-");
const u = new URL(url);
u.searchParams.set("utm_source", limpa(source));
u.searchParams.set("utm_medium", limpa(medium));
u.searchParams.set("utm_campaign", limpa(campaign));
if (content) u.searchParams.set("utm_content", limpa(content));
console.log(u.toString());
