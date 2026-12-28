import assert from "node:assert/strict";
import test from "node:test";
import worker from "../worker";

test("legacy weather requests are gone without fetching static assets", async () => {
  const env = {
    ASSETS: {
      async fetch() {
        throw new Error("Retired weather endpoint looked up an asset");
      },
    },
  };

  for (const method of ["GET", "HEAD"]) {
    const request = new Request("https://example.workers.dev/weather?lang=hi", {
      method,
    });
    const response = await worker.fetch(request, env);
    assert.equal(response.status, 410);
    assert.equal(response.headers.get("Cache-Control"), "no-store");
    assert.equal(
      await response.text(),
      method === "HEAD" ? "" : '{"error":"weather_retired"}'
    );
  }
});
