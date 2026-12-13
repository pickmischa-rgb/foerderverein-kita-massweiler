// Seiten, deren Texte im Admin-Bereich bearbeitet werden.
// Kein Nunjucks im Text, damit Eingaben aus dem Admin-Bereich 1:1 erscheinen.
export default {
  layout: "layouts/seite.njk",
  templateEngineOverride: "md",
  eleventyComputed: {
    permalink: (data) => `/${data.page.fileSlug}/`,
  },
};
