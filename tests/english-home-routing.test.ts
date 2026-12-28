import assert from "node:assert/strict";
import test from "node:test";
import worker from "../worker";

const origin = "https://example.workers.dev";
const pages = new Map([
  ["/index.html", "Hindi home"],
  ["/en/index.html", "English home"],
  ["/en/privacy/index.html", "English privacy"],
  ["/en/404.html", "English not found"],
]);

function assetFixture() {
  const lookups: string[] = [];
  return {
    lookups,
    env: {
      ASSETS: {
        async fetch(request: Request) {
          const url = new URL(request.url);
          lookups.push(url.pathname + url.search);
          if (url.pathname === "/en//index.html") {
            url.pathname = "/en/index.html";
            return Response.redirect(url, 307);
          }
          const page = pages.get(url.pathname);
          return new Response(page ?? "missing", {
            status: page ? 200 : 404,
            headers: { "Content-Type": "text/html" },
          });
        },
      },
    },
  };
}

test("the English home reads its exact prerendered file on GET and HEAD", async () => {
  for (const method of ["GET", "HEAD"]) {
    const { env, lookups } = assetFixture();
    const response = await worker.fetch(
      new Request(origin + "/en/?x=1", { method }),
      env
    );
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("Location"), null);
    assert.deepEqual(lookups, ["/en/index.html?x=1"]);
    assert.equal(await response.text(), method === "HEAD" ? "" : "English home");
  }
});

test("the English index alias keeps its query and redirects only once", async () => {
  const { env, lookups } = assetFixture();
  const alias = await worker.fetch(
    new Request(origin + "/en/index.html?x=1"),
    env
  );
  assert.equal(alias.status, 301);
  const location = alias.headers.get("Location");
  assert.equal(location, origin + "/en/?x=1");
  assert.deepEqual(lookups, []);

  const home = await worker.fetch(new Request(location!), env);
  assert.equal(home.status, 200);
  assert.equal(home.headers.get("Location"), null);
  assert.equal(await home.text(), "English home");
  assert.deepEqual(lookups, ["/en/index.html?x=1"]);
});

test("the root, another locale route, and a locale 404 retain their behavior", async () => {
  const { env } = assetFixture();
  for (const [path, status, body] of [
    ["/", 200, "Hindi home"],
    ["/en/privacy", 200, "English privacy"],
    ["/en/unknown", 404, "English not found"],
  ] as const) {
    const response = await worker.fetch(new Request(origin + path), env);
    assert.equal(response.status, status);
    assert.equal(await response.text(), body);
    assert.equal(response.headers.get("X-Robots-Tag"), "noindex");
  }
});
