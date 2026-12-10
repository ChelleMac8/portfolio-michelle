import { defineConfig, defineField, defineType } from "sanity";
import { structureTool } from "sanity/structure";

const image = {
  type: "image",
  fields: [
    defineField({
      name: "alt",
      title: "Descrição da imagem",
      type: "string",
      validation: (rule) => rule.required(),
    }),
  ],
};

const post = defineType({
  name: "post",
  title: "Artigo",
  type: "document",
  initialValue: () => ({ date: new Date().toISOString().slice(0, 10) }),
  fields: [
    defineField({ name: "title", title: "Título", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      title: "Endereço do artigo",
      type: "slug",
      options: { source: "title" },
      validation: (rule) => rule.required().custom((value) =>
        !value?.current || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.current)
          ? true
          : "Usa letras minúsculas, números e hífen.",
      ),
    }),
    defineField({ name: "description", title: "Resumo", type: "text", rows: 3, validation: (rule) => rule.required() }),
    defineField({ name: "date", title: "Data", type: "date", validation: (rule) => rule.required() }),
    defineField({ ...image, name: "cover", title: "Imagem de capa" }),
    defineField({
      name: "body",
      title: "Texto do artigo",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Parágrafo", value: "normal" },
            { title: "Subtítulo", value: "h2" },
            { title: "Citação", value: "blockquote" },
          ],
        },
        image,
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
});

export default defineConfig({
  name: "ideias",
  title: "Ideias · Evaristo Esteira",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID,
  dataset: process.env.SANITY_STUDIO_DATASET,
  plugins: [structureTool()],
  schema: { types: [post] },
});
