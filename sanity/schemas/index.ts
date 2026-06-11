import { defineField, defineType } from "sanity";

export const formation = defineType({
  name: "formation",
  title: "Formation",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "object", fields: [
      { name: "fr", type: "string", title: "FR" },
      { name: "en", type: "string", title: "EN" },
    ]}),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title.fr" } }),
    defineField({ name: "description", title: "Description", type: "object", fields: [
      { name: "fr", type: "text", title: "FR" },
      { name: "en", type: "text", title: "EN" },
    ]}),
    defineField({ name: "intro", title: "Introduction", type: "object", fields: [
      { name: "fr", type: "text", title: "FR" },
      { name: "en", type: "text", title: "EN" },
    ]}),
    defineField({ name: "duration", title: "Duration", type: "string" }),
    defineField({ name: "format", title: "Format", type: "string" }),
    defineField({ name: "digitalCertificate", title: "Digital certificate", type: "boolean" }),
  ],
});

export const expertise = defineType({
  name: "expertise",
  title: "Expertise",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "object", fields: [
      { name: "fr", type: "string", title: "FR" },
      { name: "en", type: "string", title: "EN" },
    ]}),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title.fr" } }),
    defineField({ name: "description", title: "Description", type: "object", fields: [
      { name: "fr", type: "text", title: "FR" },
      { name: "en", type: "text", title: "EN" },
    ]}),
  ],
});

export const article = defineType({
  name: "article",
  title: "Article",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "excerpt", title: "Excerpt", type: "text" }),
    defineField({ name: "publishedAt", title: "Published at", type: "datetime" }),
  ],
});

export const schemas = [formation, expertise, article];
