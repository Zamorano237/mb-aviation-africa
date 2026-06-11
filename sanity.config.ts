import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemas } from "./sanity/schemas";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export default defineConfig({
  name: "mbaviation-africa",
  title: "MBAviation Africa",
  projectId,
  dataset,
  plugins: [structureTool()],
  schema: { types: schemas },
});
