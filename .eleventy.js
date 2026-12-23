const path = require("node:path");
const { default: Image, generateHTML } = require("@11ty/eleventy-img");

const collectionApi = (module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets/");
  eleventyConfig.addPassthroughCopy("src/css/");

  // {% galleryImage "1.JPG", "caption" %}
  // takes an original from src/gallery/photos/, makes small/medium/large
  // webp + jpeg copies in _site/img/, and outputs a <picture> tag.
  // the browser picks the smallest size that looks sharp.
  eleventyConfig.addAsyncShortcode("galleryImage", async function (file, alt) {
    const url = eleventyConfig.getFilter("url");

    const metadata = await Image(`src/gallery/photos/${file}`, {
      widths: [400, 800, 1600], // never upscales past the original
      formats: ["webp", "jpeg"],
      outputDir: path.join(eleventyConfig.directories.output, "img"),
      urlPath: url("/img/"), // adds /11ty-blog/ on the deploy build
    });

    return generateHTML(metadata, {
      alt,
      class: "frame__img",
      loading: "lazy",
      decoding: "async",
      // how wide the image shows: full width on phones, ~one column otherwise
      sizes: "(max-width: 600px) 90vw, 400px",
    });
  });

  eleventyConfig.addFilter("formatDate", function (date) {
    return new Date(date).toLocaleDateString("en-CA", {
      year: "numeric",
      month: "short",
      day: "numeric",
      // front matter dates are UTC midnight; without this, local time
      // (e.g. Calgary, UTC-7) shows the day before
      timeZone: "UTC",
    });
  });

  // Single source of truth for tag page URLs.
  // Used by the Tag macro (links) and blog/tag.html (permalink).
  eleventyConfig.addFilter("tagUrl", function (tag) {
    const slugify = eleventyConfig.getFilter("slugify");
    // slugify turns Chinese/Japanese into "" -> keep the tag text instead
    return `/blog/tag/${slugify(tag) || tag}/`;
  });

  eleventyConfig.addCollection("posts", function (collectionApi) {
    return collectionApi
      .getFilteredByGlob("src/blog/posts/**/*.md")
      .sort((a, b) => b.date - a.date);
  });

  eleventyConfig.addCollection("recentPosts", function (collectionApi) {
    return collectionApi
      .getFilteredByGlob("src/blog/posts/**/*.md")
      .sort((a, b) => b.date - a.date)
      .slice(0, 2);
  });

  eleventyConfig.addCollection("tagList", function (collectionApi) {
    const posts = collectionApi.getFilteredByGlob("src/blog/posts/**/*.md");

    const tags = new Set();

    for (const post of posts) {
      for (const tag of post.data.tags ?? []) {
        tags.add(tag);
      }
    }

    return [...tags].sort();
  });

  return {
    // pathPrefix: "/11ty-blog/",
    dir: {
      input: "src",
      includes: "_includes",
      output: "_site",
    },
    templateFormats: ["md", "njk", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk",
  };
});
