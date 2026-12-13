import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/CNAME");
  // Schriftart lokal einbinden (keine Google-Fonts -> DSGVO-freundlich)
  eleventyConfig.addPassthroughCopy({
    "node_modules/@fontsource/nunito/files/nunito-latin-400-normal.woff2": "assets/fonts/nunito-400.woff2",
    "node_modules/@fontsource/nunito/files/nunito-latin-700-normal.woff2": "assets/fonts/nunito-700.woff2",
    "node_modules/@fontsource/nunito/files/nunito-latin-800-normal.woff2": "assets/fonts/nunito-800.woff2",
  });

  const MONATE = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
  const MONATE_KURZ = ["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];
  const TAGE = ["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"];
  const d = (v) => (v instanceof Date ? v : new Date(v));

  eleventyConfig.addFilter("datumLang", (v) => { const x = d(v); return `${TAGE[x.getUTCDay()]}, ${x.getUTCDate()}. ${MONATE[x.getUTCMonth()]} ${x.getUTCFullYear()}`; });
  eleventyConfig.addFilter("datum", (v) => { const x = d(v); return `${x.getUTCDate()}. ${MONATE[x.getUTCMonth()]} ${x.getUTCFullYear()}`; });
  eleventyConfig.addFilter("tag", (v) => d(v).getUTCDate());
  eleventyConfig.addFilter("monatKurz", (v) => MONATE_KURZ[d(v).getUTCMonth()]);
  eleventyConfig.addFilter("isoDatum", (v) => d(v).toISOString().slice(0, 10));
  eleventyConfig.addFilter("jahr", () => new Date().getFullYear());
  eleventyConfig.addFilter("limit", (arr, n) => arr.slice(0, n));

  // Termine: aufsteigend sortiert; "kommend" = heute oder später (zur Build-Zeit,
  // zusätzlich blendet JavaScript im Browser vergangene Termine aus)
  eleventyConfig.addCollection("termine", (api) =>
    api.getFilteredByGlob("src/termine/*.md").sort((a, b) => a.date - b.date)
  );
  eleventyConfig.addCollection("termineKommend", (api) => {
    const heute = new Date(); heute.setUTCHours(0, 0, 0, 0);
    return api.getFilteredByGlob("src/termine/*.md").filter((t) => t.date >= heute).sort((a, b) => a.date - b.date);
  });
  eleventyConfig.addCollection("aktuelles", (api) =>
    api.getFilteredByGlob("src/aktuelles/*.md").sort((a, b) => b.date - a.date)
  );

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
}
