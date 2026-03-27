import { definePluginEntry } from "openclaw/plugin-sdk/plugin-entry";

export default definePluginEntry({
  id: "test-plugin",
  name: "Test Plugin",
  description: "A minimal test plugin",
  register(api) {
    api.logger.info("Test plugin loaded");
  },
});
