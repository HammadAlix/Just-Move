import { defineCliConfig } from "sanity/cli";
import { dataset, projectId } from "./env";

export default defineCliConfig({
  api: { projectId, dataset },
  // Hosted at https://justmove.sanity.studio
  studioHost: "justmove",
  deployment: { appId: "pdr7nbrzfzycedf0fz647c3c", autoUpdates: true },
});
