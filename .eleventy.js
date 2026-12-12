const markdownIt = require("markdown-it");
const footnote = require("markdown-it-footnote");

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/fonts");
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/CNAME");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  eleventyConfig.addPassthroughCopy("src/.nojekyll");

  const md = markdownIt({ html: true, linkify: false, typographer: false }).use(footnote);
  eleventyConfig.setLibrary("md", md);

  const toDate = (d) => (d instanceof Date ? d : new Date(d));
  eleventyConfig.addFilter("isoDate", (d) => toDate(d).toISOString().slice(0, 10));

  // 更新日志：新的在前；同一天按版本号降序
  eleventyConfig.addCollection("changelogDesc", (api) =>
    api.getFilteredByTag("changelog").sort(
      (a, b) => b.date - a.date || String(b.data.version).localeCompare(String(a.data.version), "en", { numeric: true })
    )
  );

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
    templateFormats: ["njk", "md", "html"],
  };
};
