import assert from "node:assert/strict";
import test from "node:test";
import { POST } from "../app/api/requests/route.js";

test("retired submission endpoint returns a non-cacheable 410 without reading the request", async () => {
  const request = new Proxy({}, {
    get() {
      assert.fail("The retired endpoint must not read request properties");
    },
  });

  const response = await POST(request);
  assert.equal(response.status, 410);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.deepEqual(await response.json(), {
    ok: false,
    error: "Email submissions are no longer available. Please use the WhatsApp request form.",
  });
});
