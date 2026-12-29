import { defineConfig } from "@trigger.dev/sdk";

export default defineConfig({
  // Your project ref, from the Trigger.dev dashboard's project settings.
  project: "proj_unghfbfkghvnrfyvekea",
  dirs: ["./src/trigger"],
  // Counts compute time only: while a run waits for an owner's click, the clock is stopped.
  maxDuration: 300,
  retries: {
    enabledInDev: true,
    default: {
      maxAttempts: 3,
      minTimeoutInMs: 1000,
      maxTimeoutInMs: 10000,
      factor: 2,
      randomize: true,
    },
  },
});
